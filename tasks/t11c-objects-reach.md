# T11c – Interactive objects: reach

**Goal:** the rest of the object API — map actions, compendium, turn order, object-to-object, raw sheet paths, animated pieces, more starters — PLAN.md §9 (API) and §9c.
**Files:** crittervtt/crittervtt.html (anchors: the T11a object host API, `function putShape`, `walls and lights`, fog code, compendium lookup (`srd/` loading), `function advanceTurn`, T1 condition durations, T11b starter objects).
**Contract:** every new action goes through the same validated host API, runs on the brain host only, lands in the GM log with undo, and counts against the per-object budget. No Homebase protocol change.
**Links, targets and regions** (PLAN §9 "Links, targets and regions"; built first, on branch `t11c-links` from `t11a-objects`, since it needs only the runtime):
- `to` targets (`user` / `holder` / `area` / `link` / token id) and `ev.user`
- More → Link to… sets the object's default target and its links to other objects
- `{do:'signal'}`: hop limit 3, counts against the receiver's budget
- More → Area…: GM draws a rect/circle/polygon per scene; `areaEnter` / `areaLeave`; `to:'area'` hits ≤ 20 tokens with one undo
- Links, targets and areas change only through GM-only `askGM` ops

Check: the lever signals a trap object, and the trap's area damages every token inside. One undo restores all of them. A map potion heals whoever drinks it.
**Done when:** every §9c box checked on :8787 at desktop AND 375×812 with GM + player: each new action undoes cleanly from the GM log; `sheet.raw` reads/writes in at least dnd5e, pf2e and blades; a frame-sheet piece animates (still frame under reduce motion); crystal ball, countdown and compass starters work.
**Branch:** t11c-objects-reach from t11b-objects-workshop (or main once merged).
**Model:** workhorse (default); call `reviewer` on the map-action diff.
**Not in scope:** player authoring, live UI on the piece, audio/Sounds, handouts/notes API (PLAN.md §9 Later); backend files; releases.

Read AGENTS.md and crittervtt/PLAN.md §9 first. Report ≤10 lines: `T11c done|blocked · commits · checks · notes · questions`.
