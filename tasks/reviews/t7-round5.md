Not OK to merge: 2 medium findings (1, 2). Both are small fixes inside the new design. Everything else is low.

# T7 review, round 5: GM request redesign (89cb360 against 450fb50)

Line numbers are `crittervtt/crittervtt.html` at 89cb360 unless another file is named. The shim is
`crittervtt-desktop/app/shim/homebase-client.js` at 89cb360.

## The design in short

The new design swaps four layers of flags for one rule: sync, then dedupe, then the handler. That is the right shape.
The sync is sound on Cloudflare. A `chg` goes out synchronously inside `writeOne` (worker.js 403), before any later
ack on the same socket. The shim applies `chg` in its message handler and runs listeners in microtasks, all before
the ack's task (shim 115, 154). So after the sync, the writer's copies are at least as new as the server's state at
the moment the sync was handled. Homebase has no fencing, so the invariant rests on the election being exact. Two
gaps let it slip for longer than "a few milliseconds":

- the writer check happens when the ask arrives, not when it runs (1);
- a skip can outlive the sleep that caused it (2).

## Round-1 to round-4 findings

| # | Status |
|---|---|
| R4-1 fresh flag reset by presence deltas | fixed: flag removed, sync instead |
| R4-2 woken tab runs queued asks from a stale copy | fixed for asks queued before the freeze. Still open when the freeze falls inside the sync round trip (1) |
| R4-3 owner tabs write with an empty peer list | fixed: no local run in a lobby. Side effect in 8 |
| R4-4 skip expiry stalls every minute | fixed: no timer. Now the skip can last too long (2) |
| R4-5 give-up never fires in the writer-is-me branch | fixed: `r.t` is armed before `gmExec` (18141) |
| R4-6 `GMQ.stale` leak, 60-char gmdone msg | leak gone (`stale` removed); clipping remains, accepted |
| R3-3b `gmDone` writes the whole local map | unchanged. A late second writer still erases entries from the doc (low, see 3) |
| R3-1 Music Link elected | still fixed. Its presence is not empty, so the 3 s "fresh" rule never admits it. An app that joins with empty presence is a candidate for at most 3 s (costs one 4 s resend) |
| R2/R1 items | no regressions found |

## Homebase protocol

Unchanged. `git diff 450fb50 89cb360 -- crittervtt-desktop` is empty. `gm-sync` uses the existing `emit` with `to`.
For an absent peer both servers answer `ack {ok:false}` (worker.js 517, server.mjs 285), and `gmSync` counts any
resolve as success. If the tab is not in the room, the server sends no ack, and the 5 s timeout covers that.
Self-hosted caveat in 10.

## Cost per request (free plan)

- **Row writes, a buy:** sheet + stock (limited stock only) + chat line + gmdone, plus 1 more when the chat log is
  full: the oldest line is deleted (`addLog` 3212). So 3 to 5, not "3 + 1".
- **Cancel:** 1. **Refusal and "already done":** 0.
- **Billed incoming messages:** ask, sync, write batch, answer = 4 per request, plus 1 per resend.
- **Outgoing:** not billed, but each request pushes every written doc to every lobby subscriber. That includes the
  ~5 KB gmdone doc, so a 6-player loot burst is ~200 KB of pushes. That's fine, but the doc's "about 6, all to
  single peers" leaves it out. See 6.

## Findings

1. **The writer check and the handover pause run when the ask arrives, not when the handler runs.** medium, 18175 `onAskIn` / 18088 `gmRun` / 18079 `gmSync`.
   `onAskIn` checks `gmPeer(skip) === me` once, then queues the request on `GMQ.chain`. By the time `gmRun` gets to
   it, the request may have waited behind earlier requests (each waits for a sync and a write ack) plus up to 5 s of
   sync. In that time another tab can become the writer: a second owner window turns visible, or a co-owner becomes
   writer when the owner tab hides. The new writer waits out its 1 s pause, takes the asker's 4 s resend, syncs and
   runs `q`. The old writer then runs it from its chain, and if the two syncs overlap, `q` applies twice.
   Before 89cb360 the doc's invariant ("runs a request only if … it is the writer") held at run time. Now it holds
   only at arrival.
   Second hole: a phone that freezes after sending the sync and before its ack is handled. On wake the ack sits in
   the stream *before* every `chg` that arrived while it slept. So the handler runs on the state from before the
   sleep: it misses the other writer's gmdone entry for `q` and writes whole-doc sets over minutes of changes
   (round-4 #2 again, in a narrower window). Whether the overdue 5 s timer fires before the ack is not specified.
   Also, `GMQ.since` is updated only in `gmPeersIn`. A handover caused by a skip or by a "fresh" peer timing out
   gets no 1 s pause.
   Fix: pass `skip` into `gmExec`. In `gmRun`, after `await gmSync()`, return `{retry:1}` unless
   `gmPeer(skip) === myPeer()` and the sync took under 5 s (`Date.now() - t0`). The self-path in `gmSend` should do
   the same.

2. **A skip can outlast the sleep and split the table between two writers for good.** medium, 18137 (skip keyed by `presKey`) / 18056 / 3233.
   A skip ends only when the peer's presence JSON changes, when the peer leaves, or when it answers *this* asker. A
   GM phone that froze with `vis: 1` wakes with the same presence. The `vis: 0` push uses the shim's debounced
   timer (shim 236), which is clamped to at least 1 s in a hidden tab and often never fires before a freeze. On
   wake, `setPresence({vis:1})` sends a presence equal to the server's copy, so `presKey` is unchanged.
   Askers that skipped the phone keep sending to the co-owner W2 with `skip:[phone]`. Askers that never skipped it
   send to the phone, and the phone, being visible, also counts itself as writer. Now two writers serve different
   askers, with no time limit. Sync plus dedupe protects the same `q`, but not two *different* requests on the same
   doc that overlap within one round trip. Two players claiming different purse items at once lose one write and
   one item comes back. For card piles, "everyone draw a card" draws duplicates.
   Fix: on `visibilitychange` to visible, on `document` `resume`, and when a 1 s interval sees a gap over 5 s, call
   `setPresence({ wk: Date.now() })` (a real presence change ends every skip) and set `GMQ.since = Date.now()`.

3. **"Cancelled: nothing changed" can be wrong when an earlier writer's writes land late.** low, 18094 / shim 164, 102.
   The handler's writes leave after an 8 ms batch timer. If the socket drops in that window, they wait in `outq`
   and land on reconnect. The same happens for the later sheets of a paced loot write. When the old writer
   disconnects or is skipped, the new writer syncs, doesn't find `q` and records the Cancel. Then the old writes
   land: the player was told "nothing changed", and the whole-doc sheet, purse and gmdone sets from the old copy
   overwrite newer data. The window is narrow, but this is the only path to a false "nothing changed".
   Fix (asker side): if a Cancel's answer comes from a different peer than one that already received the ask, show
   "It may have gone through: check the chat" instead of `GM_CANCELLED`.

4. **`GM_FAIL` says "nothing changed" after a handler throws partway.** low, 18098.
   Handlers change `ENTS` in place (`Object.assign(ent.data, …)`, `putItemOn`) and may already have called
   `saveSheets` or `stockWrite` before an exception. The player reads "nothing changed", `q` is not recorded, and a
   second click buys again. The writer's local sheet also keeps the half-applied change, which its next save of
   that sheet writes.
   Fix: if the handler threw, answer "Something went wrong: check the chat before trying again", not `GM_FAIL`.

5. **A Cancel can't stop a request that is queued but not started.** low, 18083.
   `gmExec(q, …, cancel)` returns the queued original from `GMQ.run`, so a request waiting on a busy writer's chain
   still runs. The answer is truthful, but doc §5 says "a writer that hasn't run it records it as cancelled".
   Fix: keep a `GMQ.cancelled` set that `gmRun` checks before the handler, or change the doc to "hasn't started".

6. **Doc §6 undercounts the cost, and every player tab sends `vis`.** low, docs/gm-requests.md §6 / 3233.
   - The doc leaves out the chat-trim row write and the fan-out of gmdone and the other written docs.
   - While a request runs, each resend gets a `busy` reply and adds another final reply (an extra `.then(reply)`
     per resend, 18177).
   - Player tabs send a presence on every tab switch, but only host tabs' `vis` is ever read.
   Fix: correct §6, send `vis` only when `amGM()`, and skip the extra `.then(reply)` when `GMQ.run` already had `q`.

7. **A request queued across a lobby switch runs on the new lobby.** low, 18082-18088.
   `GMQ.chain` and `GMQ.run` are not tied to `lobbyToken`. `stock-set` and `purse-edit` don't name a sheet, so an
   old lobby's queued GM edit writes the new lobby's stock or purse.
   Fix: capture `lobbyToken` in `gmExec` and return `{retry:1}` in `gmRun` if it changed.

8. **With no room (join failed, older Homebase), the GM can't do any shop, stock, purse or loot action.** low, 18107.
   `askGM` now refuses with "Not connected to the table" while the database is connected. That is safer than
   round 4's local run, but the message is wrong.
   Fix: say "Live table features are off on this Homebase", or allow local runs when `!lobbyRoom` and the owner
   has no co-owners.

9. **The gmdone message is clipped to 60 characters.** low, 18068. A dedupe answer can cut a buy or partial-save
   message mid-word ("… But it saved only pa").
   Fix: keep 120 characters, or store the status only and rebuild the text.

10. **On the self-hosted server the sync is ordered only up to a few awaits.** low, server.mjs 293-318 / 378.
    `writeOne` awaits `scopeData` and `scopeSize` before it broadcasts the `chg`, and each socket has its own queue
    and throttle. So another socket's write that is mid-await, or waiting in its throttle queue, can be pushed
    after the writer's sync ack. The Cloudflare worker handles writes synchronously, so this applies only to the
    self-hosted server. It matters only if the previous writer's writes are being throttled during a handover.
    Fix: none needed in the protocol. Fix 1 narrows it; note it in the doc.
