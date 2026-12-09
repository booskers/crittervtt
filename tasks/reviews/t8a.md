Not OK to merge: 2 medium findings (duplicate cards via undo / owner writes racing the writer).

# t8a cards engine: review of `git diff main...t8a-cards`

Line numbers are `crittervtt/crittervtt.html` on branch t8a-cards.

1. **Medium**: undo can bring back a card that is now in a pile. `cardTurn`/`cardFlip` (18850-18851), card resize in `endPointer` (~5892), front/back and drag moves push `{op:'set'|'sets', before}`. `undo()` (5548-5551) calls `putShape(id, before)` even when the card has since been picked up, discarded or returned. The board shape is recreated while the card is also in a pile, so the same card is in two places. `cardsHeal` (18889) runs only from `cardsChanged` (pile snapshots), so nothing repairs it until the next pile change. **Fix:** in `undo()`, skip `set`/`sets` entries whose shape is gone (or whose `t:'card'` is in a pile), and call `cardsHeal()` from the shapes snapshot as well.

2. **Medium**: an owner's direct shape write can resurrect a card the writer just removed. Flip, turn, move and resize go straight to `putShape` (18850-18851, ~5892). The writer's pick-up/discard does `removeShape(boardId)` (18767). Under last-write-wins, an owner write that lands after the delete recreates the shape while the card already sits in a hand or discard. Healing again waits for a pile change (see 1). **Fix:** run `cardsHeal()` on `t:'card'` shape changes too, or drop owner writes to a card id with a pending `CPEND`/`CT.hide` entry.

3. **Low (worker note 1, a real bug)**: the ghost snaps back at 5 s but the card stays hidden. `cardsMove` (18810-18822) removes the ghost after 5000 ms and toasts "the card stays in your hand until they do". `CT.hide` is only cleared in `.finally`, though, and askGM can retry for up to 60 s. The card is then neither on the board nor visible in the hand, and the toast is false. **Fix:** in the 5 s timer, also delete the ghosts' `CT.hide` keys and re-render the tray. Alternatively, keep both until settle and change the toast to "Still waiting for the GM…".

4. **Low (worker note 2, mostly not a bug)**: "You left the table before the GM answered" (gmSend, 18255) fires when `lobbyToken` changes. Only `enterLobby` changes it (~3510; called from reclaim 3497, create 3604, join 3626, afterProfile 3644, continue dialog ~14523). A GM simply coming back does not do that. If testers saw it then, something re-ran `enterLobby` on the asker's side (reconnect → afterProfile/reclaim). The text is safe (it says to check chat, and dedupe via gmdone prevents doubles), but its cause is wrong. **Fix:** reproduce once, and if `enterLobby` re-runs for the same code, keep `lobbyToken` when `code === S.lobby`.

5. **Low/Medium**: a player can search a free deck. In the `move` handler, `fr === 'deck'` only checks `mayDeck` (18758). A non-host can therefore move any named card out of a free deck (e.g. via `__cards.ask` or a crafted askGM) instead of the top card. PLAN treats searching a deck as GM-only. The casual model limits this, but it is a rules hole, not just devtools peeking. **Fix:** for non-hosts, refuse `f === did` in `move` (deck→anywhere goes only through `draw`, which pops the top card).

6. **Low**: `k: newId()` on draw, draw several, shuffle and deal (19021-19023, 19114) makes every click a unique request. The GMQ.live double-click guard (keyed on kind + JSON(data)) never matches, so a double click deals or draws twice. Retries still reuse one `q`, so network resends are fine. Separately, two identical `cardsMove` calls: the second gets `{ok:false}`, and its `.finally` clears `CT.hide`/ghost of the still-pending first one (18820). **Fix:** drop `k` (or derive it from a per-menu-open id), and clear only keys this call added.

7. **Low**: `restoreTable` (7491) writes piles with `cardsWrite` directly, bypassing the writer. If a non-writer host restores while a player's move is in flight, the writer's flush can overwrite part of it. Rare (host-only action). **Fix:** route the restore through `askGM('cards', {op:'restore'})`, or pause CPEND before writing.

8. **Low (design/layout)**: `.ctray` (2094) uses `max-width: calc(100vw - 72px - 420px)`, which collapses to near zero on desktop windows narrower than ~700 px (the phone media query covers ≤760 only if its override applies; check 761-900 px). `.cunder` uses hard-coded colours instead of tokens (trap 5). `cardsGmMenu` (19071) has `heldBy && …`, and `heldBy` is always truthy (dead condition). **Fix:** `max-width: max(240px, calc(100vw - 492px))`, use tokens in `.cunder`, and remove the `heldBy &&` guard.

9. **OK (checked, no finding)**
   - Spectators are refused (`!host && !isPid(who)` in the handler; `isSpectator()` in `mayTouch` 5581).
   - Hidden info: chat lines name counts, not faces. Hands are lobby docs readable with devtools, which the casual model accepts.
   - Cost: about 4 row writes and 4 billed messages per draw plus the gmdone push, fine for the free plan.
   - The Homebase protocol is unchanged (no diff under `crittervtt-desktop/`). Rewind restores card docs and shapes together through the server's `restore`, so the count invariant holds there.
   - GM handover: the new writer re-checks after sync, and `cardsHeal` waits for `CPEND` to be empty.
   - Lobby switch: `leaveLobby` clears shapes, and piles reload from the new lobby's snapshot.
