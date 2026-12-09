# T8c – Cards: GM tools

**Goal:** make people draw / deal (face-down, revealed, or GM-only), per-pile hand visibility locked once play starts, versus-game setup with GM-hidden hands, card-mat scene setting — PLAN.md §8c.
**Files:** crittervtt/crittervtt.html (anchors: the t8a card engine and tray, `DM toolkit`, scene settings, `function stateWrite`).
**Contract:** builds on t8a pile docs and request path; a deal to many people is one batched write through `writePaced`. No Homebase protocol change.
**Done when:** every §8c bullet checked on :8787 at desktop AND 375×812 with GM + two player clients; in a versus game the GM client never renders others' hand faces; chat shows "GM dealt 1 to <name>" for GM-only deals.
**Branch:** t8c-cards-gm off t8b-decks.
**Model:** workhorse (default).
**Not in scope:** card actions, turn structure, win conditions, cards in Camp.

Read AGENTS.md and crittervtt/PLAN.md §8 first. Report ≤10 lines.
