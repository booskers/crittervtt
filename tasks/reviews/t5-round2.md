# T5 review, round 2: fix commit 57d0b60

Diff `57d0b60~1..57d0b60 -- crittervtt/crittervtt.html`. Line numbers are at 57d0b60.

## The 8 round-1 findings

| # | Status | Note |
|---|---|---|
| 1 | Fixed | Max 400 rows, 24 per message every 100 ms, one `reorder`/`requestDraw`. Worker buckets queue and don't drop, so import followed by undo (~800 ops) only waits. |
| 2 | Fixed | Picture via `stashWrite(id, …)`, fog via `FOG.scenes[id]`, dialog modal while busy. |
| 3 | Fixed | `id === S.live` guard puts the entry back on the stack. |
| 4 | Fixed | Decode and shrink happen in `readMapFile` before the scene exists; `job.stop` handles undo during the writes. |
| 5 | Fixed | Undo removes the fog entry, chunks and thumbnail. See new 5 for the `deleteScene` half. |
| 6 | **Partly** | See new 4. |
| 7 | Fixed | 60 MB cap, decoded once, `m.pic`/`nat.src` dropped. |
| 8 | Fixed | `stopPropagation`, and Escape is ignored while busy. |

Multi-point walls: every reader I found handles them (`sceneWalls` → vision, fog, lights, pathing `15134`, `folWall`; `hit`, `bbox`,
`translated`, `wallEndAt`, `wallSnap`, wall-end drag and commit, `drawBuilderShape`, thumbnails, `duplicateScene`, restore via
`validShape`). Doors stay 4-length, so `doorAt`, `toggleDoor` and the fogged-door check at 5359 are safe.

## New findings

1. **Medium: undo of an import leaves the scene's later shapes as orphan rows.** `crittervtt.html:15059-15061`
   The undo deletes every `sc === id` shape locally with `S.shapes.delete`, but deletes in the database only the import's
   own rows (`written`). Tokens, drawings, notes and hand-drawn walls added to the map after the import stay in `shapes/`.
   They come back on reload and stay in other clients' `S.shapes`, attached to a scene that no longer exists, and they count
   toward the 20,000-doc and 64 MB limits. Unlike `deleteScene`, nothing can bring them back.
   Fix: write deletes for all `sc === id` ids (paced: `[...S.shapes].filter(s.sc===id)` → `[sid,null]`), not only `ops.slice(0, job.done)`.

2. **Low: the paced writer can overwrite edits made during the import and bring back erased walls.** `crittervtt.html:15049`
   `ops` holds the shapes as they were at import time. If the GM drags a wall end or erases an imported wall before its batch
   goes out, `putShape`/`removeShape` writes first and the paced writer then writes the old row over it. The erased wall
   reappears for everyone, including the GM through the echo.
   Fix: in the loop, `const cur = S.shapes.get(sid); if (d && !cur) continue; if (d) d = cur;`.

3. **Low: the paced writer reads `lobbyPath()` on every batch.** `crittervtt.html:15046-15052`
   If the lobby changes during the 1-2 s of writes (or during undo's deletes, when no modal blocks the menu), the rest of the
   rows go to the new lobby as invisible orphans. If the GM goes solo, they go to `lobbies/null/…` and each one shows a writeErr toast.
   Fix: capture `const path = lobbyPath()` at the start and stop when `!shared() || lobbyPath() !== path`.

4. **Low: round-1 #6 is only half fixed: a dropped PNG or PDF still navigates the page away.** `crittervtt.html:9756-9757`
   `mapIn` now rejects files with an image or PDF MIME type, so `dragover` isn't cancelled. The `drop` event then never fires
   on the board and the browser opens the file, losing the table. The new toast only reaches files with an empty or JSON type.
   Fix: in `dragover`, call `preventDefault()` for any `kind === 'file'` (GM only) and set `dropEffect = mapIn(ev) ? 'copy' : 'none'`.

5. **Low: `deleteScene` counts picture chunks from the decoded picture, so it can miss them.** `crittervtt.html:13143`
   `sceneBgState` returns `src: ''` when the picture didn't decode, when `scenes/<id>` was never written, or when `stashLoad`
   failed. Any of these leaves the chunk count at 0. An import interrupted mid-upload (tab closed) is one way to get there,
   because `stashWrite` writes `scenes/<id>` after the chunks. Chunks left over from an earlier, larger picture are also
   never counted, since `stashWrite` doesn't trim them.
   Fix: delete `scenebg/<id>_0..11` unconditionally (12 is `stashLoad`'s maximum); do the same in `undoMapImport`.

6. **Low: failures still end in a success toast.** `crittervtt.html:15039-15043`
   `stashWrite(...).catch(writeErr)` turns a failed picture upload (quota, connection) into a resolved promise. The shapes
   are then written and the GM is told "Imported … with N walls", but the scene has no `scenes/<id>` doc and leaves
   orphaned chunks. Shape write errors are likewise fire-and-forget.
   Fix: on a `stashWrite` rejection, run `undoMapImport` and toast that the import failed; count shape write errors and mention them.

7. **Low (version skew): clients on older pages reject multi-point walls.** `crittervtt.html:4934`
   The old `validShape` needs `a.length === 4`. A desktop install still on the 1.4.0 bundled page, or any cached
   service-worker copy, drops every packed wall from `sceneWalls`. Players on those clients see and walk through the imported
   map's walls once fog vision is on.
   Fix: ship the importer only together with a desktop/sw update, or note it in the release (no code change needed if released together).
