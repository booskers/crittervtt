# T4 – Follow the leader

**Goal:** Follow… menu, marching-order list (drag to reorder), followers walk the leader's recorded path respecting walls/doors, chain icon, dotted drag line, pause during turn order — PLAN.md §4.
**Files:** crittervtt/crittervtt.html (anchors: `putShape`, long-press menu, token move/path code, walls & doors block, `advanceTurn`).
**Contract:** none — following state in existing lobby docs; end positions only, never per-frame writes.
**Done when:** every PLAN.md §4 bullet checked at desktop AND 375×812 on :8787 with two clients (leader + follower), all 11 systems; moving your own token ends following. Via `checker`.
**Branch:** t4-follow from the default branch
**Model:** workhorse (default).
**Not in scope:** elevation (T3), pathfinding beyond the recorded path, backend files.

Read AGENTS.md and crittervtt/PLAN.md §4 first. Report ≤10 lines.
