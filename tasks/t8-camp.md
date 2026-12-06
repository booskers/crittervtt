# T8 – Camp (side-on paper stage)

**Goal:** Camp as a scene kind: three.js side-on stage with parallax, sets/DoF/moods/tint/lights, character cut-outs on stands, walk-on arrangement, Go to camp / Back to the map, speech bubbles, poses, NPC visitors, Rest menu — PLAN.md §Camp and its build steps.
**Files:** crittervtt/crittervtt.html (anchors: scene kinds/transitions, `stateWrite`, sheet builders, chat); rebuild crittervtt/prototypes/camp/index.html FIRST as the stage renderer, then move it into the page.
**Contract:** none — set stored with the campaign; each person's position/pose in their own lobby doc, end positions only, never per frame; pictures shared like map pictures.
**Done when:** the PLAN.md §Camp build-step boxes ticked in order, each checked at desktop AND 375×812 on :8787; quality Auto/Full/Light tiers behave; reduce-motion paths verified; background-removal model licence checked (not @imgly AGPL, not RMBG non-commercial). Via `checker`; `reviewer` on each build-step diff.
**Branch:** t8-camp from the default branch (after T7; one branch per build step is fine)
**Model:** switch session to opencode-go/glm-5.4 before starting (renderer + cut-out pipeline).
**Not in scope:** shop/loot in camp, cooking/watch/crafting (later); the round campfire look (superseded); backend files.

Read AGENTS.md and crittervtt/PLAN.md §Camp first. Work the six build steps in order, one at a time. Report ≤10 lines per step.
