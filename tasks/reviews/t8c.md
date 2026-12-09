Not OK to merge yet: one medium (finding 1), the rest low. Line numbers are from `git show t8c-cards-gm:crittervtt/crittervtt.html`.

# T8c review (feature commit 9e35b7e, diff main...t8c-cards-gm)

The review was read-only. I did not start a server, so the 375×812 check and the three-client check in the brief are unverified.

## Findings

1. **Medium: a GM-only (blind) card shows its face to its holder while a play is pending.** crittervtt.html:18963 (`cardsMove` ghost) together with :18677 (`seesFace`).
   When the holder plays a blind card face down (menu, Enter or drag), the page builds a `CT.ghost` entry with `owner: meId()` and no `bl`. `drawBoardCard(g, true)` then gets `seesFace` = true and draws the face at reduced alpha. The face stays visible until the writer answers, which can be up to 60 s with a slow GM. This breaks the "only the GM knows" promise for exactly the person it is meant to hide the card from.
   Fix: when building the ghost, add `...(isBlind(deck, it.c) && !it.up ? { bl: 1 } : {})`.

2. **Low: failure toasts name a blind card to its holder.** :18889 and :18892.
   "`<card>` isn't on the board any more" and "`<card>` has moved: nothing changed" go to the asker. If the asker is the holder of a blind card (for example after the GM returned the hand), the toast shows the card's name.
   Fix: when the card is blind (`shape.bl`, or in `p.bl`), use "That card…" instead of `cardName`.

3. **Low: player-owned decks let a non-GM deal to any string id.** :18840.
   Since t8c, a deck owner (a player) may `deal`, and `to` only gets `typeof string` and a 60-character cap. A crafted ask can create hand docs for ids that are not people. If an id holds a `/`, the doc may land outside `cards/`, and those cards drop out of the pile accounting. The versus op already filters its ids.
   Fix: `.filter(x => isPid(x) || x === 'gm')`, as in the versus op at :18803 area.

4. **Low: give and take back changes "others may draw" by side effect.** :18809.
   Giving a table deck sets `free = false`. Taking it back (`to = ''`) keeps `false`, so the table deck stays closed. Giving an owned deck straight to another player keeps the old owner's `free` setting.
   Fix: on take-back, restore `free: true`. On a change of owner, set `free = false`.

5. **Low: versus hands are only hidden by convention for board cards the GM can touch.** :19020, plus `mayTouch` :5621.
   On a versus deck, the GM sees backs, but "Take into your hand" and "Turn face up" stay offered for every player's face-down card. The pick-up puts the face in the GM's hand silently: the chat says only "picked up 1 card". That is GM authority, but it undercuts "GM never renders others' hand faces".
   Fix: for `!gmSeesHands(deck)`, hide "Take into your hand" on cards whose owner is someone else (keep "Back to X's hand").

6. **Low: card-mat snapping applies the lead shape's delta to a mixed selection.** :5154 together with :5957 and :5484.
   With the mat on, a selection led by a card moves tokens by the card's half-square delta, which takes them off token snap. A selection led by a token moves cards by the token's snap, not the mat's. Elevation is unaffected: the card branch returns before the token and elevation logic. Remote drag presence (:5874) is unsnapped until the drop, which is cosmetic.
   Fix: in the commit, snap each card in `act.ids` with `matSnap` separately, or apply the mat only when every selected shape is a card.

7. **Low: Versus with a card mat is two separate steps.** :19305 and :19309.
   The mat is written only on `r.ok`. If the ask gives up ("The GM didn't answer…") but ran anyway, the game exists without its mat. Its undo entry is also separate from the game.
   Fix: acceptable as is. Alternatively, set the mat before asking and undo it on a refusal.

8. **Low: discarding a blind card shows its face to everyone, including the holder who never saw it.** :18935.
   This follows the stated rule ("in a pile it is plain again"), but the hand menu gives no warning and Delete/Backspace discards at once.
   Fix: add the hint "Discarding shows it to everyone" on blind cards in `cardHandMenu`, or ask for confirmation.

9. **Info: the owner of a player-owned deck leaves or is removed.** :18677 area (`deckBoss`).
   The deck keeps `owner`, so only the GM acts on it, and the tab shows "(Someone's)". The GM can take it back with Give. The t8b library rules (no update or delete while piles exist) are unchanged and still apply. Nothing breaks.
   Fix: none needed. Optionally, list "take back" in the GM menu for decks whose owner left.

## Checked and fine

- **Integrity with the t8a engine:**
  - deal, draw and versus are each one handler result. The deck, every hand, the chat line (id `q`) and `gmdone` go out in one batch, so dedupe, the handover pause and the sync rule cover them as in t8a. A writer handover or reconnect cannot duplicate or lose cards beyond what t8a already allows for `new`.
  - `bl` is cloned in `get()` and pruned in `flush()` and `cleanPile()`. Heal, CPEND, restore/Rewind (`cardsRestorePiles` via `cleanPile`, which keeps `vis`, `owner` and `bl`), scene undo of a flip (`before` keeps `bl`) and wipe are unaffected.
- **Visibility lock:** it is derived from state (`deckInPlay`) and enforced on the writer, so a mid-game join or a Rewind sees the right lock without extra state.
- **Blind and hidden cards:**
  - The hand fan uses the back URL with empty alt, and the aria-label and title say "A card only the GM knows". The drag float uses the back.
  - The menu title is generic, and reveals are blocked.
  - Board, menu and title go through `seesFace`.
  - The look-at-hand item is filtered by `gmSeesHands` and guarded inside `cardLookDlg`.
  - Whispers are members-only.
  - Export carries pile data, which is accepted under the casual model. No face data goes into DOM attributes.
- **Permissions for player-owned decks:** the writer derives `who` from the server's `msg.by`, not from the ask, so the `boss` checks for free, draw, deal, search/take and reshuffle cannot be spoofed by a non-owner. GM-only deals require `host` and a GM-visible deck.
- **Free-plan cost:**
  - A deal to N people: 1 deck + N hands + chat (+1 trim) + `gmdone`, so N+3 to N+4 rows.
  - A draw: 4 to 5 rows.
  - A hand change: 1 row per touched hand.
  - The mat: 1 scenes write.
  - There is no traffic per frame.
- **No Homebase protocol change:** the diff touches only `crittervtt.html`, `PLAN.md` and `questions.md`.
- **Design system:** every new menu item has an icon (`crossed-swords`, `eye-target` and `grab` exist), the ctx `hint` is supported, and the tabs scroll on phones. The `.blind` class has no CSS, which is harmless.
