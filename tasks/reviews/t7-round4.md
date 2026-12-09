Not OK to merge: 2 medium findings (1, 2), both in the new skip path. Everything else is low.

# T7 review, round 4 (fix commit 938c4f7, against 2594414)

Line numbers are `crittervtt/crittervtt.html` at 938c4f7 unless another file is named.

## Round-3 findings

| # | Status | Note |
|---|---|---|
| 1 Music Link elected | fixed | Table presence sets `gmq: 1` (3525); `gmPeer` counts only `gmq` peers or its own tab (18042). Presence is a merge in the shim and is re-sent on reconnect (homebase-client.js 101, 234), so the flag stays. |
| 2 Silent writer, Cancel never settles | fixed, with new bugs | Skip after 3 unanswered sends (18145); give-up after 60 s, or 15 s after Cancel (gmSend 18136-18141). The timer chain is always re-armed (4 s before every emit, 500 ms on retry / `ok:false`), so give-up always fires except in the writer-is-me branch (5). But the skip path is flaky (1) and can bring back a stale writer (2). |
| 3 New writer without gmdone | fixed | `GMQ.ready`, fresh `get` on becoming writer, `S.log` id check. |
| 4 gmdone size | fixed | See (c). |
| 5 GM with empty peer list writes | mostly fixed | Now only an owner with no co-owners; still two owner tabs can both write (3). |
| 6 Offline click | fixed | Refused at once when the room is disconnected. |
| 7 `rowMerge` on positional arrays | fixed | Only lists of objects with a string `name`. |
| 8 gmdone write untracked | fixed | `gmDone` returns its promise, part of `allSettled`. |
| 9 Re-sends pile up offline | fixed | No emit while disconnected or while the last ack is pending; a dropped socket rejects the ack, so `acking` clears. |
| 10 Older-copy retry forever | fixed | Re-`get` after 10 s. |
| t6 nit (autosave timeout text) | fixed | `savesOk`; Critter Sounds never calls `ask`, so no change for it. |

## (b) The sameTab rule

A tab always counts itself; others count it only once its `gmq` presence arrives. The shim joins with `presence: {}` and holds presence pushes while no one else is in the room (`push`, homebase-client.js 228). So when a second table tab B of the owner joins a room where tab A sat alone, each sees the other without `gmq` until A's held push and B's 80 ms push arrive, and both think they are the writer for roughly one round trip plus 80 ms. A request in that window can run in both (low, see 3). After that they agree. Two tabs never disagree for long through sameTab; they can through the per-asker skip list (2).

## (c) gmdone size

Kept small: 50 entries × `[q (~30), status, msg ≤ 60]` is about 5 KB per write, down from ~20 KB, still one extra row write per applied request. Fine.

## New findings

1. **A writer chosen by skip resets its "fresh" flag on every presence change, so it keeps answering "retry".** medium, 3518 + 18070.
   `onPeers` sets `GMQ.fresh = false` whenever `gmPeer() !== myPeer()`. The writer that took over through an asker's skip list (A, while the asleep tab P sorts lowest) has no skip entry of its own, so its `gmPeer()` is P and every peer/presence delta, including cursor moves at ~8/s, clears `fresh`. `fresh` is only re-fetched when an ask arrives, and the asker's retry comes 500 ms later, so on a table where anyone moves a cursor the request loops on "retry" until the 60 s give-up: the skip fix for round-3 #2 doesn't work in an active game.
   Fix: clear `fresh` only when the set of eligible host peers changes (keep a key of sorted gmq host peer ids in `onPeers`), not on every presence delta.

2. **A passed-over tab that wakes runs its queued asks from a stale copy and writes over newer data.** medium, 18172 `onAskIn` / 18145.
   The first three sends to P (before the skip) carry no skip, and they sit in P's socket ahead of A's later `chg` pushes. When P resumes, it handles them in order: for P, `gmPeer()` is P, `ready` and `fresh` are true, its `GMQ.done` and `S.log` don't have `q` yet, and the sheet `ts` check passes. It runs the request again and whole-doc writes the sheet, stock and purse from its pre-sleep copy, undoing anything changed since (other buys, sheet edits). After a give-up ("check the chat before trying again") the player's retry plus P's late run is a real double buy. Other askers that never skipped P also treat P as writer again while A still writes for the asker that skipped it, so two writers run in parallel for up to 60 s.
   Fix: in `onAskIn`, answer "retry" and set `fresh = false` when the tab just woke (a 1 s interval stamps `GMQ.tick`; a gap over 5 s means the event loop slept), so a resumed tab reads gmdone and the docs before writing.

3. **Two owner tabs can both write during the first round trip, or for the whole session if one tab has no room.** low, 18112 / 18124.
   `alone` means "owner and no co-owners", not "no other tab of mine". With `S.peers` empty (just joined, or `lobbyRoom` null after a failed join) `to` is null and the owner runs its own stock/purse edits locally while another owner tab is the elected writer; the sameTab window in (b) is the same race. Whole-doc last-write-wins drops one side.
   Fix: run locally on `!to` only when `!lobbyRoom` and the join failed is ruled out (e.g. `!shared()`), else wait on the peer list with the retry loop.

4. **The GM's own edits stall ~12 s every minute while an asleep tab is listed.** low, 18039 / 18145.
   `GMQ.skip` entries expire after 60 s, so the next request after that sends three more times to the asleep tab before passing it over again.
   Fix: renew the skip entry instead of expiring it while the skipped peer stays silent (expire only on an answer from it or when it leaves the peer list).

5. **Give-up never fires when the asker became the writer and a handler hangs.** low, 18147 (writer-is-me branch in `gmSend`).
   That branch re-arms the timer only after `gmExec` settles; a handler whose write promise never settles (stuck in `outq`) leaves the wait row up forever.
   Fix: set `r.t = setTimeout(() => gmSend(r), 4000)` before calling `gmExec` there, as in the remote branch.

6. **`GMQ.stale` and the 60-char gmdone message.** low, 18081 / 18052.
   `GMQ.stale` keeps an entry for every request abandoned while stale (tiny leak); a re-asked id after a reload gets the message clipped to 60 chars.
   Fix: delete the `stale` entry in `gmSettle`/give-up and on `gmDone`; accept the clipping or keep 120 chars.
