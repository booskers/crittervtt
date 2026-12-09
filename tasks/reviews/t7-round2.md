Not OK to merge: 1 high and 3 medium findings (1-4), all in the new single-writer path.

# T7 review, round 2 (fix commit 39967d2)

Reviewed `git diff 39967d2~1 39967d2`. Line numbers are from `crittervtt/crittervtt.html` at 39967d2.
Homebase client facts used below (`crittervtt-desktop/app/shim/homebase-client.js`): `set()` updates the local copy at once but
sends the write after an 8 ms batch timer (164); `emit()` goes out immediately (230) and is broadcast to the whole room,
although the server already supports a `to` field (worker.js 517).

## Round-1 findings

| # | Status | Note |
|---|---|---|
| 1 Undo refunds a missing item | fixed | 18082 refuses when the `_shop` tag isn't on the sheet. |
| 2 Concurrent buys / player overwrites shop | fixed | Buys go through `askGM`; players never call `shopWrite`. New races in findings 1-3. |
| 3 Price parse in one-number systems | fixed | First number is taken. |
| 4 Redraw after button clicks | fixed | Only INPUT/TEXTAREA/SELECT block the redraw (see 9). |
| 5 Double Undo | fixed | `GMQ.undone` plus the `live` key stop it. The `btn` argument of `shopUndo` is never passed (3876), so the button doesn't disable (see 10). |
| 6 Purse claim races | fixed | Claims and GM purse edits go through the GM. |
| 7 GM writes to sheets lost | partly | The field merge (7854) works for money. Whole arrays still lose (see 5), and the flush order is wrong (see 1). |
| 8 Existing money | fixed | `ep` added and spent but never given as change. `walletPay` desk-checked with ep: the fallback coin always exists and change is exact. Importers fill the coin keys. |
| 9 Locale and fractions | fixed | `numEn`, plus a grouping and decimal regex. `.5 gp` reads as 5 gp (low, not listed). |
| 10 Loot includes everyone | fixed | Checkboxes, ticked for players who are present. |
| 11 Done criteria | partly | Blades and Daggerheart were checked live. No GM-named system (PbtA/Savage/Fate) was checked, and that's the path changed in 18. |
| 12 Undo of a sale after spending | fixed | Refuses and says how much is missing. |
| 13 / 14 Overflow | fixed | Stash capped at 40, coins at 9,999,999, loss reported. |
| 15 / 16 / 17 / 18 / 21 | fixed | |
| 19 Stock doc | fixed | Old shops' per-item `stock` is dropped by `sanitizeShop`. That's harmless while T7 is unreleased. |
| 20 Loot copied from sheet | fixed | Removal is by name (see 8). |

## New findings

1. **A sheet edit made just before Buy/Sell/Claim is overwritten, and the GM's copy of the sheet goes stale.** high, 17949 `flushEnt` + 17983 + 7851.
   `flushEnt` queues the player's pending sheet write, which goes out 8 ms later, but the `ask` emit goes out at once. So the GM's client runs the request on the sheet as it was *before* the player's edit (wrong wallet, missing item) and writes the whole doc over the player's edit. Then, on the GM's client, the player's older snapshot arrives and replaces `ENTS` (the GM has no pending save). The GM's own echo is skipped by the `raw.by === CLIENT && ts <= local.ts + 5000` rule. The GM now holds a copy without the purchase while the server has it. The player's next buy within that state is computed from the stale copy and writes it back. That refunds the first purchase and drops its item, while the stock stays decremented.
   Fix: make `flushEnt` return the `set()` promise and `await` it in `askGM` before emitting. Also send the sheet's `ts` with the request, and have the GM wait briefly (or refuse with "try again") until its copy is at least that new.

2. **An answer after the 5 s timeout still applies: money is taken after the player saw "nothing changed", and a retry buys twice.** medium, 17980-17983.
   This is realistic on a phone with a shaky connection. The emit is delivered, the socket drops, and the `ask-re` is lost (emits aren't stored), or `emit()` rejects with "connection dropped" after the server already forwarded it. Either way the player reads "nothing changed". The GM has already charged them and posted "X buys Y" in the chat, and the late toast only fires within 30 s and only if the answer arrives at all. A player who clicks Buy again gets a new `q`, so the GM's `GMQ.seen` dedupe never triggers: two purchases, two stock. For sales and claims it's the same, only in the player's favour or against them. The request-id dedupe exists but nothing ever re-sends an id, so today it guards nothing.
   Fix: make requests idempotent and reconcile instead of cancelling. On timeout or reconnect, re-send the **same** `q` (up to about 15 s) and use whatever answer comes back. Use `q` as the buy's `_shop` tag and the log line's id, so any GM (including a new one after a handover, see 3) can check `S.log` for `q` and answer "already done" instead of applying it again. Until there's a final answer, say "No answer yet: check the chat before trying again", never "nothing changed". If a GM-side cancel is wanted as well, add an `ask-x {q}` that marks `q` refused **only if it hasn't run yet**. It must never undo something that already ran.

3. **The writer can be two clients, or one that's asleep.** medium, 17959-17963 `gmPeer` + 17988 `onAsk`.
   (a) Every client picks the GM from its own `S.peers`. While peer lists disagree (the owner just joined, a co-owner is still listed for some clients), the owner and a co-owner both accept requests, because `onAsk` checks only `d.to === me && amGM()`. That gives two writers with separate `STOCK`/`PURSE`, which is the race the helper exists to prevent.
   (b) The owner's peer is chosen by sorting random peer ids. If the owner also has a phone tab that went to sleep, its socket can stay listed for minutes, and every request from the table times out (then finding 2 applies).
   (c) If the GM leaves mid-request, the player is told "nothing changed" although the request may have run.
   Fix: in `onAsk`, answer `{ok:false, retry:true}` unless `gmPeer() === me`, and let `askGM` retry the same `q` against the new `gmPeer()`. Prefer a host peer with fresh presence (or the most recently active one) over the lowest peer id. This needs the idempotency from 2.

4. **Write echoes from another writer are dropped for good while our own write is pending.** medium for card piles, low today, 17923-17924 `onPurseDoc` / `onStockDoc`.
   While `pursePend > 0`, any snapshot is ignored and not kept. If another client's write lands then (a co-owner during a handover as in 3a, or a GM `shopWrite` from another host tab), it's lost locally until the next change. Card piles will hit this more often.
   Fix: keep the last snapshot that arrived while pending and apply it when the counter reaches 0, unless it's older than our own write (compare a `v`/`ts` field written into the doc).

5. **The field merge loses one side when both changed the same array.** low, 7854-7858.
   The merge works per top-level key. If the player touches any inventory row (qty, eq, rename) while a GM Undo, loot removal or claim changes `inv`, the player's copy wins. A buy Undo then refunds the money but leaves the item, so the player keeps both. A claim removes the item from the purse but it never lands on the sheet.
   Fix: for `inv` (and other row lists) merge by row: take the remote rows' adds and removes against the base, and keep local edits.

6. **Shop, stock, sheet and log writes aren't atomic.** low, 18017-18045 / 17940.
   A buy writes the sheet (`saveEntNow`), `state/shopstock` and the log line as separate ops in one `each: true` batch, so each can fail on its own (size, rate limit). Only the GM sees `writeErr`; the player was already told "Bought". Loot with more than one sheet goes through `writePaced`, spread over time, while the purse is written at once. Accept this under the casual model, but the player should hear about a failure.
   Fix: have the handler `await` its writes (`Promise.all`) before answering, and return `ok: false` with "saved only partly, tell the GM" on any rejection.

7. **Players can still write shop/purse/stock directly.** low (by design), 17905-17921.
   The UI never lets a player call `shopWrite`/`purseWrite`/`stockWrite` (handlers run only when `to === me`, and `gmPeer` is always a host). But the server accepts any lobby-doc write, so a modified client can still set stock or the purse. That's in line with the casual model (AGENTS.md trap 6). Noted so card piles don't assume server enforcement.
   Fix: none needed. Document it in the `GMQ` comment.

8. **Loot removes the first same-named item from the source sheet.** low, 18151.
   If the sheet has two "Potion of Healing" rows, or the dragged row was renamed or moved after the drag, the wrong row (possibly an equipped one) leaves the sheet. Dragging the same row twice into the loot removes two.
   Fix: store `{ent, idx, name}` at drag time, prefer `inv[idx]` when its name matches, and refuse duplicate `_from` entries.

9. **A redraw after a click drops keyboard focus.** low, 17935-17938.
   Since a focused button no longer blocks the redraw, a keyboard user who presses Buy/Claim/X loses focus to `<body>` on the next `shopRefresh`.
   Fix: remember the focused control's `aria-label` before the redraw and refocus the matching element afterwards.

10. **The `btn` argument of `shopUndo` is dead.** low, 3876 / 18068.
    The chat renderer calls `shopUndo(m)`, so the button never disables. A second click after the first answer came back is still refused by `GMQ.undone`, but only on the same GM client (lost on a GM handover before the log snapshot shows `undone`).
    Fix: `u.onclick = () => shopUndo(m, u)`.

11. **Requests are broadcast to the whole room and can be silently dropped when large.** low, 17983 / worker.js 515.
    Every `ask`/`ask-re` goes to every peer (N messages each). A `loot` request with up to 40 full items can pass the server's 60,000-character emit limit, which drops it with no ack, so it shows as "GM didn't answer". This only happens when the GM clicking isn't the chosen peer, for example a co-owner while the owner is present.
    Fix: add an optional `to` to the shim's `emit()` (the server already supports it, no protocol change) and send only item ids or the dragged rows' references, not the full item data.

12. **The GM's own edits fail while the peer list is empty.** low, 17976.
    Right after joining, or if `room.join` failed (the catch at 3522), `gmPeer()` is null, so the GM's own stock, purse, loot and Undo actions say "The GM isn't at the table". Before this commit they worked.
    Fix: in `askGM`, run locally when `amGM()` and `gmPeer()` is null or is me.

## Checked and fine
- `onAskRe` accepts an answer only from the peer it asked (`w.to === msg.peer`). `from.uid` comes from the server-stamped `msg.by`, and `host`/`who` are computed on the GM's side, so a player can't claim GM rights.
- `gmRun` serializes on `GMQ.chain`. The handlers are synchronous and update `STOCK`/`PURSE`/`ENTS` before returning, so each request sees the one before it, and a throwing handler doesn't break the chain.
- The `live` key stops double clicks while a request is out. A deliberate second purchase of the same item during that time is ignored silently (acceptable).
- The `mayUse` and `ent.sys`/`kind` checks are in every player handler. Undo, purse-edit, stock-set and loot require `from.host`.
