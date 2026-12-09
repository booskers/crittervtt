OK to merge: nothing medium or higher. Four lows and two info notes.

# t8a cards engine, round 3: review of `git diff fd2848d~1 fd2848d`

Line numbers are `crittervtt/crittervtt.html` at fd2848d.

## Round-2 findings

| # | Status |
|---|---|
| 1 restore deletes restored board cards (medium) | Fixed (7459-7472): piles go through the writer first, then the board. Board cards come back only when the pile restore succeeded, so heal never sees a restored board card whose card sits in a current pile. When the restore fails, today's board cards stay and the backup's are skipped, so no card is lost. See finding 1 for the "may have run" case. |
| 2 CARDS_DEV on in production | Fixed (18947): opt-in only (`?cardsdev=1` or `tt.cardsdev` = 1). It is off by default in the artifact, Electron, the Worker and self-hosted builds. |
| 3 player can't undo a bottom/shuffle put-back | Fixed for free decks (18786, 18808). Another player can't use it, because `by[c]` must equal the asker's `who`. It can't duplicate cards, because `order.includes` plus splice still guard the take, and draw, deal, move, shuffle, reshuffle and reset clear the entry. Not fixed for GM-dealt decks (finding 2). |
| 4 second draw dropped silently | Fixed (18247, 18839): `dup` gives a toast. |
| 5 heal starves | Fixed (18924-18944): a running timer isn't restarted, and pending writes reschedule at 500 ms. |
| 6 csig cost on every client | Fixed (3567). |

## New findings

1. **Low (7465-7469): a restore that ran but reports failure loses the backup's board cards.** `GM_GIVEUP` (60 s, no final answer) and `GM_MAYBE` (Cancel pressed) both return `ok:false`, but the writer may have applied the piles. Then `cardsBack` is false and the backup's board cards are skipped. Those cards are in no restored pile, so they are gone until a deck reset. Today's board cards whose cards are now in piles are healed away, and the toast "The cards stayed as they were" is wrong. **Fix:** decide per card instead of with one flag: skip a backup board card only when its `deck|card` is in a current pile (`CARDS`) at that moment, and remove a current board card only when the backup's board or piles hold that card.

2. **Low (18785 before 18786): a player still can't undo a put-back into a GM-dealt deck.** Players may put cards back into a deck with `free:false` (no `mayDeck` check on the target). The undo takes the card from the deck, and `fr === 'deck' && !mayDeck` refuses it ("The GM deals from this deck.") before the new `by` exemption is checked. **Fix:** skip the `mayDeck` refusal when `p.by && p.by[it.c] === who`.

3. **Low (18808): the put-back right never expires.** `by[c] = who` stays until someone draws, moves or shuffles that card. So a player who puts a card on the bottom, or shuffles it in, as a game action can take that exact card back into their hand at any later time. That is a deck search limited to their own card. This is not a cheat vector under the casual trust model, but it is more than "undo". **Fix:** store a time with it (`by[c] = who + '|' + Date.now()`) and accept it only within, say, 2 minutes, or clear `by` entries on the next foreign move from that deck.

4. **Low (18256, 18270): asks now outlive leaving the table if you come back to the same code.** This is intended for reconnects. It also means that if the lobby is dropped and re-created with the same code within the 60 s ask lifetime (or the asker leaves and rejoins), the next 4 s resend delivers the same `q` to the new table's writer. Its `GMQ.done` and log have never seen it, so it runs there: a draw, move or even `restore` from the old session applies to the new table if the deck ids match (they do when the new table was set up from a backup of the old one). It needs code reuse within a minute, so it is unlikely. **Fix:** keep the code check, but also store the lobby's creation stamp (`S.made` or the owner doc's ts) in `r` and settle when it differs.

5. **Info (18937-18944): heal's 3 s grace is per timer, not per dupe.** The timer is no longer restarted. A card id in `first` that stopped being a dupe and became one again just before the timer fires is removed with almost no grace. On the writer its own moves apply piles and shapes locally at once, so this needs a late foreign write. It is harmless in practice. If it ever shows, keep a first-seen time per id instead of the `first` list.

6. **Info (7465): restore toast on `dup`.** A second restore while the first still waits returns `{ok:false,msg:'',dup:true}`, and the toast says "no GM answered". Cosmetic.
