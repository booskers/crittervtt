# T2 – Targets and applying damage

**Goal:** Targeting (long-press / T), roll cards carrying targets, damage/heal application with per-system rules, permissions, concentration, 10 s undo — PLAN.md §2.
**Files:** crittervtt/crittervtt.html (anchors: `putShape`, `renderEntryCore`, `persistEnt`, `const SYSTEMS`, per-system sheet blocks, `advanceTurn`).
**Contract:** none — targets as a small lobby doc per person (cleared on leave); no Homebase protocol change.
**Done when:** every PLAN.md §2 bullet checked on local Homebase :8787 at desktop AND 375×812, for each system with health (5e, PF2e, CoC, Daggerheart, V5, Shadowrun, Savage Worlds, generic). Via `checker`; then `reviewer` on the diff.
**Branch:** t2-targets from the default branch
**Model:** switch session to opencode-go/glm-5.4 before starting (cross-system logic).
**Not in scope:** condition durations (T1), elevation, any backend file, SRD data, drive-by refactors.

Read AGENTS.md and crittervtt/PLAN.md §2 first. First feature in the build order; T1 depends on it. Report ≤10 lines.
