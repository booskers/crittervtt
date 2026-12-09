# T8a – Cards: engine and play

**Goal:** generic card engine for all 11 systems — pile docs with one writer per pile, card shapes on the board, card tray (desktop fan / phone sheet), built-in 52+2 and tarot designs, deck/hand/board/discard actions, chat lines, counts, accessibility — PLAN.md §8 (top part) and §8a.
**Files:** crittervtt/crittervtt.html (anchors: `function putShape`, `function persistEnt`, `function stateWrite`, the shared paced writer `writePaced`, `function renderEntryCore`, `phones: the dice panel`, `function advanceTurn` / `TRN.deck` for Savage Worlds, scene undo, Rewind).
**Contract:** pile = lobby doc `lobbies/<CODE>/cards/<pileId>`; card on the board = shape `kind: 'card'`; player requests over the existing `emit` room with a request id. No Homebase protocol change. Savage Worlds `TRN.deck` logic stays untouched.
**Done when:** every §8a bullet checked on :8787 at desktop AND 375×812 with a GM and a player client (GM on localhost, player on 127.0.0.1), including the race check (two clients draw from one shared pile at once → no duplicate), GM offline → owner fallback / read-only, and the dev-build card-count invariant holding. Tray layout gets the owner's final approval: leave that box unticked and add it to questions.md.
**Branch:** t8a-cards from the latest feature branch (t7-shops, or main if t7 is merged).
**Model:** strongest available (multiplayer core logic).
**Not in scope:** deck designer / library (t8b), GM deal tools / versus setup / card mat (t8c), card actions (dice, conditions, damage), cards in Camp or Notes.

Read AGENTS.md and crittervtt/PLAN.md §8 first. Report ≤10 lines.
