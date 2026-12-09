Not OK to merge: 1 high and 1 medium finding (1, 2), both in writer election. Everything else is low.

# T7 review, round 3 (fix commits 00f1fd6..dced8a4, plus 7ee549d~4..7ee549d)

Line numbers are `crittervtt/crittervtt.html` at dced8a4 unless another file is named.

## Round-2 findings

| # | Status | Note |
|---|---|---|
| 1 Sheet edit overwritten / stale GM copy | fixed | `askGM` awaits `flushEnt` (18009), sends the sheet `ts`; `gmExec` answers retry while its copy is older (18054). `entDoc` ts is monotonic. The server pushes the `chg` to the GM before the later `evt`, so the check normally passes the first time. See 6 for the offline case. |
| 2 Late answer / retry buys twice | fixed | One `q` per action, re-sent every 4 s, `state/gmdone` dedupe, buy tag and log id = `q`, "Waiting for the GM…" + Cancel, settled only by a final answer. Residual gap in 3. |
| 3a Two writers | mostly fixed | Non-elected hosts answer retry (18120). Still two writers when the peer list is empty (5). |
| 3b Asleep / wrong owner peer | not fixed | Still the lowest peer id of the owner's tabs (18032). See 1 and 2. |
| 3c GM leaves mid-request | fixed | Same `q` goes to the next writer. |
| 4 Echoes dropped while pending | fixed | `PEND.held` + ts (17949). |
| 5 Array merge | fixed for `inv`, but too broad (7). |
| 6 Not atomic, player not told | fixed | Handlers return `w`, answer "saved only partly". The gmdone write itself isn't in `w` (8). |
| 7 Direct writes | fixed | Documented in the GMQ comment. |
| 8 Loot removes wrong row | fixed | `{ent, list, idx, name}` refs, duplicates refused. |
| 9 Focus lost | fixed | |
| 10 Undo `btn` | fixed | |
| 11 Broadcast / size | fixed | Per-peer emit, refs instead of items, 50,000-char guard. |
| 12 GM edits with empty peer list | fixed, see 5 | |

## Homebase protocol (per-peer emit)

Unchanged. `emit` already accepted `to` in both servers (worker.js 517, server.mjs 285), with the same `ack {ok:false}` when the peer is gone; the shim only passes it through, and the asker handles `ok === false` (retry in 500 ms). `emit()` now returns the ack instead of `undefined`; no existing caller uses the return value.

## Election: can clients disagree, and for how long?

All clients compute `gmPeer()` from the server's peer list, `S.owner` and `S.roles`. Peer deltas reach everyone within about one round trip, so a normal handover disagrees for well under a second, and a non-writer answers retry, so a disagreement costs a 500 ms loop, not a double write. Longer disagreements: a joiner whose roles doc hasn't arrived (sees no co-owners), and a host whose peer list is empty or whose room join failed (finding 5). Everyone agrees on a dead or non-table peer, which is worse (1, 2).

## New findings

1. **A Music Link tab of the GM can be elected, and then no request is ever answered.** high, 18032 `gmPeer` + 3518 (`S.peers` filters only `presence.dj`).
   Music Link is served from the same origin (`<Homebase>/music`, `app://critboard/music.html`), so it shares `hb.uid` with the GM's table tab and joins `lobby-<code>` with presence `{app:'music-link'}`. It counts as an owner peer. If its random peer id sorts lowest (about half the time), every buy, sell, claim, loot and the GM's own stock/purse edits go to it and wait forever (the GM's own too, because `to !== myPeer()`). Cancel goes to the same peer and never settles either.
   Fix: elect only table tabs: set `presence.gmq: 1` in the table's own presence (3525) and have `gmPeer` filter on it.

2. **A writer that never answers locks the request forever: Cancel can't settle it, and the stalled peer is never skipped.** medium, 18087-18113 `gmSend` / 18032.
   Round-2 3b is still open. A sleeping phone tab of the owner stays listed until its socket closes (minutes on hibernating Cloudflare sockets), and is elected if its peer id sorts lowest. The player re-sends every 4 s without end, the "live" key blocks the button, and "Cancelling: waiting for the GM…" stays up because only a final answer settles. That's correct for safety (2 needs a final answer), but there's no way out.
   Fix: after about 3 unanswered sends to the same peer, pass it over (keep a per-session `skip` set and let `gmPeer` take the next host peer); after about 60 s with Cancel pressed, settle locally with "No answer: check the chat before trying again" (never "nothing changed").

3. **The worker's stated gap (a new writer without the gmdone snapshot) is real but narrow.** low, 18039 `gmDone` / 18048 `gmExec`.
   What closes most of it: the table sends `sub` before `room.join` (subscribeTable 3503, join 3515) on one socket, so a newly joined tab has the scope snapshot, gmdone included, before it can receive an `ask`; and the old writer's gmdone row goes in the same 8 ms batch as its sheet/log rows, and the server pushes that `chg` to the new writer before the asker's re-send arrives. What's left: (a) the gmdone row is a separate op in an `each: true` batch, so it can fail alone while the sheet write succeeds (its promise isn't in `w`, so nobody is told); (b) `gmDone` writes the whole local map, so a writer whose map is missing entries erases them from the doc; (c) loot with more than one sheet goes through `writePaced`, so its sheets land after the gmdone row.
   Fix: gate `gmExec` on `GMQ.ready` (set by the first `onGmDoneDoc` after `subscribeTable`, else answer retry), and when `gmPeer()` changes to me, `await db.doc(gmdone).get()` once before handling; as a second guard, answer "already done" when `S.log` has an entry with id `q`.

4. **gmdone costs one extra row write per request and broadcasts up to ~20 KB each time.** low, 18039.
   Every applied request (and every cancel) rewrites the whole doc: 100 entries × (30-char id + up to 160-char message). That's +1 row write on top of a buy's 3 (about +33%, acceptable on the free plan), but each write is pushed in full to every subscriber of the lobby. Growth is bounded at 100. Any lobby member can also push real entries out with 100 cancels of random ids (casual model, noted only).
   Fix: store `[q, status]` plus a message clipped to 60 chars, and keep 50 entries.

5. **A GM with an empty peer list still runs requests itself, a second writer.** low, 18079.
   `amGM() && !to` runs locally. Right after joining that's a short window. If `room.join` failed (catch 3522), that co-owner stays a writer for its own stock/purse edits for the whole session while another host is the elected writer, and whole-doc last-write-wins drops one side's change.
   Fix: run locally only when `!lobbyRoom` and no other host can exist (`!shared()`), else wait for the peer list (retry loop) like everyone else.

6. **Offline, a click waits silently, then runs minutes later.** low, 18066-18072 `askGM`.
   `await flushEnt()` hangs while offline (the write waits in `outq` with no socket to fail on), and the "Waiting for the GM…" row is created only after it. On reconnect the request goes out with no warning.
   Fix: start the 5 s wait-row timer before the flush, or refuse at once with "Not connected" when the socket is down.

7. **`rowMerge` runs on every array key, including positional ones.** low, 7884.
   For arrays of numbers/booleans (slots, track boxes) or rows without `name`, the multiset diff reorders or pairs wrong rows: for example, remote `[2,1,0]→[1,1,0]` against local `[2,0,0]` gives `[0,0,1]`. It only happens when the GM's write lands during the player's 1.2 s save debounce on the same key, but the old behaviour (local wins) was safer there.
   Fix: call `rowMerge` only for `inv` (or arrays whose rows are all objects with a `name`), and keep local otherwise.

8. **The gmdone write is not tracked.** low, 18039 / 18057-18061.
   `gmDone` isn't part of `w`, so a failed gmdone row gives the player "Bought" while the dedupe record is missing (feeds 3a).
   Fix: return the write promise from `gmDone` and add it to the `allSettled` list.

9. **Re-sends pile up in the out-queue while offline.** low, 18094.
   `gmSend` emits every 4 s whether or not the socket is open; each emit waits in `outq` (no timeout), so 10 minutes offline queues about 150 copies per request, flushed at once on reconnect. The writer dedupes by `q`, so it's only traffic and request rows on the DO.
   Fix: skip the emit while the room reports disconnected (`onConnection`), or while the previous emit's ack is still pending.

10. **An older-copy retry has no ceiling.** low, 18054 / 18124.
    If the writer's copy of the sheet never catches up (its snapshot lost), the asker loops every 500 ms until Cancel. Cancel works here (it's checked first), so this is only noise.
    Fix: after about 10 s of retries, let the writer re-`get` the sheet doc.

## The t6 round-4 lows (7ee549d~4..7ee549d)

- `homebase-client.js` `ask`: correct. The same `msg` object goes into `outq`, so `indexOf` finds it; a timed-out queued request is spliced out and its wait deleted, so the reconnect flush (line 102) skips it. Critter Sounds bundles the client but never calls `saves`/`saveNow`/`restore`/`drop`, so there's no change for it. One pre-existing nit (low): a request that was sent but answered after 9 s still says "This Homebase has no autosaves yet", although a slow restore may still run. Fix: say "No answer yet: check the saves list before trying again" when `i < 0` and the server is known to support autosaves.
- `writePaced` 30 s, `undoMapImport` deleting the old lobby's picture rows after a lobby switch, and the "may not have saved" wording: fine.

## Checked and fine
- `onAskRe` takes a final answer from any host but only for its own `q` and `to`; only the elected writer sends finals, and a former writer that already ran the id may answer it, which is correct.
- Cancel is checked before running and after "already done"; a cancel during the run gets the real result (`GMQ.run`).
- `PEND.held` takes our own echo (`ts == p.ts`) and drops another writer's older write; `docTs` stays monotonic under clock skew.
- `q` (about 30 chars) fits the 40-char checks; buy tag, log id and dedupe key agree.
