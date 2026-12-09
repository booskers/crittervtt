# T8b – Cards: deck designer and library

**Goal:** GM deck designer (frame templates, back, size presets, accent with AA check), fast entry (CSV paste, image-folder drop), private library + "Add to table" frozen copy, `.critterdeck` export/import, limits — PLAN.md §8b.
**Files:** crittervtt/crittervtt.html (anchors: the t8a card engine, the handouts picture pipeline in `the GM's handouts`, `function persistEnt`, table export/import, autosaves/Rewind).
**Contract:** library at `u<uid>/decks/<id>`; table copy at `lobbies/<CODE>/decks/<id>`; designs referenced by id from t8a piles; pictures by reference, never inside pile docs. No Homebase protocol change.
**Done when:** every §8b bullet checked on :8787 at desktop AND 375×812; a 200-card design with pictures imports, plays through t8a and survives export → import and Rewind; "Update from library" and delete are blocked while piles are in play. Designer mockup approval goes to questions.md (box unticked until the owner approves).
**Branch:** t8b-decks off t8a-cards.
**Model:** workhorse (default).
**Not in scope:** player-made designs, decks in Critter Notes, GM tools (t8c).

Read AGENTS.md and crittervtt/PLAN.md §8 first. Report ≤10 lines.
