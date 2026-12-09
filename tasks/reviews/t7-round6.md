Not OK to merge: 1 medium finding (1). The fix is one line in `gmExec`/`gmRun`. Everything else is low.

# T7 review, round 6: fixes for round 5 (b0982da against f9028fc)

Line numbers are `crittervtt/crittervtt.html` at b0982da unless another file is named.

## Round-5 findings

| # | Status |
|---|---|
| R5-1 writer check at arrival only | fixed: `mineNow` runs before and after the sync, with the 5 s elapsed check and the lobby token. One hole is left: the skip list it checks is the asker's old copy (1 below) |
| R5-2 skip outlasts the sleep | fixed for askers: a wake sends a new `wk`, so every asker's skip ends. The stand-in writer is not told (1) |
| R5-3 false "nothing changed" after late writes | fixed (`had` + `GM_MAYBE`). Small gap left: a send whose ack is lost is not counted (3) |
| R5-4 `GM_FAIL` wording | fixed |
| R5-5 Cancel can't stop a queued request | fixed (`GMQ.xq`, checked after the sync and before the dedupe, so a request that already ran still gets its real answer) |
| R5-6 doc cost, players send `vis` | fixed. Players now send no presence on a tab switch. A GM wake can send `wk` twice (4) |
| R5-7 queued request crosses a lobby switch | fixed (`tok` in `mineNow`) |
| R5-8 wrong message with no room | fixed. Known edge: this message also shows in the moment between entering a lobby and `room.join` resolving (3531). That's acceptable |
| R5-9 gmdone msg clip | fixed (120) |
| R5-10 self-hosted ordering | documented |

Can a legitimate writer get stuck answering "retry"? Not for honest clients. The pause is per skip list and starts
again only when that list's writer changes, not on every cursor or presence update. The worst case for an honest
client is about 1 to 1.5 s more delay the first time a skip list is seen (2). A modified client can make it loop (2).

Can `wk` flap? A GM tab that keeps freezing while visible goes through one cycle per freeze: wake, skips end,
up to 12 s of misses, skip again. That costs latency, not correctness, and is the intended trade.

## Findings

1. **The stand-in writer keeps running queued requests after the woken writer comes back.** medium, 18119 `mineNow` / 18108 `gmExec`.
   `mineNow` calls `gmView(skip)` with the skip list the asker sent when the request arrived. When phone P wakes,
   its `wk` ends the askers' skips. But W2, the co-owner that stood in for P, still evaluates every request in its
   chain with `skip: [P]`. So `gmPeer([P])` still returns W2, and the re-check after the sync still passes. P's
   pause is 1 s from its wake. W2's backlog can be longer than that: the whole table piled onto W2 while P was
   asleep, and a loot burst with paced sheet writes takes about 2 round trips per request. For that time there
   are two writers. Two different requests on the same doc (purse, loot, stock, card piles) that overlap within
   one round trip lose a write. The same `q` can also apply twice: the asker resends it to P while W2 still has it
   queued. This is the exact case that the comment at 3233 says can't happen.
   Fix: in `gmExec`, store `skip.map(p => [p, presKey(S.peers.find(x => x.peer === p))])`. In `mineNow`, drop the
   entries whose peer has left or whose `presKey` has changed before calling `gmView`. Or have askers send
   `[peer, presKey]` pairs.

2. **The view cache can be churned, and a new skip list always pays the pause.** low, 18079.
   `GMQ.views` evicts by insertion order once it holds more than 8 entries. The `""` view is created first, so it
   is evicted first. `gmPeersIn` then recreates it on the next presence update (cursors send about 8 per second)
   with `since = now`. An asker that sends 9 or more different skip lists, including made-up peer ids, which
   `onAskIn` does not filter, keeps the real writer paused, and every request gets "retry". Honest clients use
   only a few lists. Separately, a view seen for the first time starts with `since = now`, so a writer that has
   held that role for minutes still answers "retry" twice (about 1 to 1.5 s and 4 more billed messages) for the
   first request with a new skip list.
   Fix: before keying, filter `skip` to host peers that are present. Never evict `""`. Start a new view at
   `since: 0` when `gmView([])` already names the same writer.

3. **`had` misses a send whose ack is lost.** low, 18191.
   `r.had.add(to)` runs only when the emit's ack arrives. When the socket drops after the ask is delivered, the
   shim rejects the emit with "dropped before it answered" (shim 123). Then `had` lacks that tab. A later Cancel
   answered by another tab says "Cancelled: nothing changed", even though the first tab may have run the request
   with its writes waiting in its `outq`. A Durable Object restart that drops every socket at once is the
   matching failure. The window is narrow, but this is the last path to a false "nothing changed".
   Fix: add `to` to `had` when sending, and remove it only on `a.ok === false` (an absent peer).

4. **One GM wake sends `wk` twice and restarts the pause twice.** low, 3245.
   After a hide of more than 5 minutes (intensive throttling: 1 tick per minute) or a mobile freeze,
   `visibilitychange` sends `{vis:1, wk}`. Within 1 s, the first tick sees a gap over 5 s and sends another `wk`,
   which goes out as a separate push because the 80 ms debounce has passed. `resume`, when it fires, is usually
   merged by the debounce. So a hide and show costs up to 3 billed presence messages, where 2 would do. Each one
   fans out to every peer and runs `gmPeersIn` on every peer. Still under the old total, because players no
   longer send anything. A main-thread stall over 5 s in a visible GM tab (a large import) also sends a `wk` and
   pauses the writer for 1 s. That costs nothing that matters.
   Fix: at the top of `gmVis`, set `gmTick = Date.now()`, so the ticker can't fire again right after an event.

5. **`GM_MAYBE` also appears after harmless "retry" answers.** low, 18163.
   `had` counts any tab that took the ask, including one that answered "retry" without running anything. A
   Cancel during a handover therefore often says "may have gone through" when nothing did. That is truthful but
   alarming, and it makes players check the chat for nothing.
   Fix: in `onAskRe`, when the answer is `retry` from a tab whose only send was retried, remove it from
   `had` (keep it if a later send to that tab is still unanswered).

## Cost check (free plan)

- `wk`: 1 billed presence message per GM wake, 2 in the case in finding 4. Players: 0 (before: 2 per tab
  switch). No row writes.
- The re-check adds no messages. A retry caused by the pause costs about 2 sends and 2 replies per waiting
  request per handover.
- No Homebase protocol change: `git diff f9028fc b0982da -- crittervtt-desktop` is empty.
