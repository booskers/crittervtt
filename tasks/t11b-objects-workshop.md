# T11b – Interactive objects: workshop

**Goal:** a GM-only Object workshop to write, preview, test, store, share and hand out objects — PLAN.md §9 (Storage) and §9b.
**Files:** crittervtt/crittervtt.html (anchors: the T11a runtime (`kind: 'object'`, object host API), the deck designer / library from T8b (GM-scope library pattern), `persistEnt`, DM toolkit `DM toolkit`, image shrink helpers near `BG_CHUNK`).
**Contract:** templates in GM private scope `u<gmUid>/objects/<templateId>` (solo → `persistEnt` store); `.critter-object` = JSON `{critter: 'object', v: 1, code, images:{hash: dataURL}, state}`. No Homebase protocol change.
**Done when:** every §9b box checked on :8787 at desktop AND 375×812 (phone: workshop usable as full-screen sheet; editing on phone may be read-mostly — note what you chose): write an object from scratch, preview it, fire every fake event, save without `label`/`describe` is refused, Give to player + Place on map create instances, template edit offers updating live instances, export → import round-trips with images, a 6 MB PNG is auto-shrunk with a visible note; the 3 starter objects work as shipped.
**Branch:** t11b-objects-workshop from t11a-objects (or main once t11a is merged).
**Model:** workhorse (default).
**Not in scope:** new API areas (t11c), player authoring, syntax highlighting libraries (plain textarea; no new dependencies), backend files, releases.

Read AGENTS.md and crittervtt/PLAN.md §9 first. Report ≤10 lines: `T11b done|blocked · commits · checks · notes · questions`.
