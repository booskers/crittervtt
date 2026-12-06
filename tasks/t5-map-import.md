# T5 – Universal VTT map import

**Goal:** Drop `.dd2vtt` / `.uvtt` / `.df2vtt` (or scene-menu Import map) → always a new scene: picture via the background pipeline, grid size/offset, walls, portals→doors, windows, lights, preview with skip tickboxes — PLAN.md §5.
**Files:** crittervtt/crittervtt.html (anchors: background/picture pipeline, scene builder bar, `walls and lights`, scene menu).
**Contract:** none — imported scene uses existing scene/shape/light docs; no protocol change.
**Done when:** every PLAN.md §5 bullet checked at desktop AND 375×812 on :8787 with a real sample file; verify new scenes start fully fogged (plan asks to confirm current behaviour). Via `checker`.
**Branch:** t5-map-import from the default branch
**Model:** workhorse (default).
**Not in scope:** light/vision simulation changes, elevation, backend files; size limits stay as the pipeline's.

Read AGENTS.md and crittervtt/PLAN.md §5 first. Report ≤10 lines.
