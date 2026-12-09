OK to merge: the round-6 medium and the four lows are fixed; nothing new is medium or higher. Finding 1 answers question (b).

# T7 review, round 7: fixes for round 6 (9234a91 against 4ce1f10)

Line numbers are `crittervtt/crittervtt.html` at 9234a91.

## Round-6 findings

| # | Status |
|---|---|
| R6-1 stand-in keeps serving its backlog | fixed. `mineNow` (18137) and `onAskIn` (18234) use `gmSkipLive`, so W2's skip of P ends when P's `wk` reaches W2. Presence JSON comes from the server relay, so `presKey` matches across clients. Old string skips still work through `gmSkipIn` |
| R6-2 view churn / fresh pause | fixed. Ids are filtered to host peers that are present, `""` is never evicted, and a new list with the same writer inherits `since` |
| R6-3 lost ack drops `had` | fixed. Sends are counted at the send and uncounted on `ok:false` or `retry` |
| R6-4 double `wk` | fixed. `gmTick` is reset in `gmVis`. No TDZ issue: `gmVis` runs only from events, after the `let` |
| R6-5 `GM_MAYBE` after a retry | fixed. Counts are per send, so one tab running the request while a later send gets "retry" is still counted |

## Question (b): late write from the old writer

It can give a wrong result, but only in a narrow window. The pause is measured from the wake on P's own clock
(`GMQ.woke`), not from when the server got P's `wk`. After a freeze the phone's socket is usually dead. P reconnects
later, often after its 1 s pause has run out. The `join` that carries `wk` and P's first `gm-sync` then reach the
server back to back. W2 learns of P only one server-to-W2 trip later. A handler that W2 started just before that
lands its write about one W2 round trip after P's sync. If P runs a request on the same doc in that gap (usually the
GM's own click, which needs no relay through another asker), P reads stale stock or purse: the last item sells
twice, or one of two purse claims is lost. A plain socket drop without a freeze does the same. P's view never shows
another writer, so `since` doesn't reset, and `GMQ.woke` isn't set either, so P has no pause at all.
A player's ask to P is much safer: it waits for that player to see P's rejoin and then for one more round trip.

A version on the stock and purse docs can't help here. Writes are blind `set`s with no server-side compare, and
the protocol can't change. A drain handshake costs messages and still misses W2's `outq` replay after a drop.

1. **The handover pause doesn't restart on reconnect.** low, 3534 (`r.onConnection`) with 18137 (`mineNow`).
   Failure: as above. Two writers for about one round trip of W2 after a GM tab rejoins, which can cause a double
   sale or a lost purse claim.
   Fix: `r.onConnection(c => { if (c && c.connected) GMQ.woke = Date.now(); updateStatus(); }, ...)`. The pause then
   starts once the server has P's `join` and `wk`, so the residual matches the handover case the design already
   accepts (a W2 round trip over 1 s, or W2's own `outq` replay after a drop). Add one sentence on this to the doc's
   § 4 "Sleep and wake".

## New findings

2. **Mixed versions: an old co-owner tab drops every new skip pair.** low, 18234 (the old `onAskIn` kept only string
   skips). A new asker that skips frozen P sends `[peer, key]` pairs. An older W2 drops them, sees P as the writer
   and answers "retry" until the 60 s give-up. This only happens while GM tabs run different versions and the GM's
   tab is frozen.
   Fix: none needed if all host tabs update together. Otherwise send `skip` as strings plus `sk` as pairs.

3. **The `c` flag is missing from old writers' replies.** low, 18248. An old writer that answers a *cancel* send with
   "retry" leaves out `c`, so the asker subtracts a send that was never counted. That can clear a real `had` entry and
   bring back a false "nothing changed". This needs mixed versions plus a cancel arriving while the writer changes.
   Fix: count cancel sends separately (`r.hx`), or subtract only if `r.had.get(peer) > (pending cancels to it)`.
   Or accept it as transitional.

## Cost check

No new messages and no row writes. Skip pairs add about 12 bytes per skipped peer to each ask. The fix in 1 adds
nothing. There is no protocol change.
