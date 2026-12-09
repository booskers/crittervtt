# Questions for the owner

## T5 map import: should plain "+ New scene" start fogged too?
Checked: a new scene starts with fog **off** (`FOG_DEF.on = false`). The map import turns fog on for the scene it makes.
- A: leave it, so only imported maps start fogged (**recommended**, because a blank scene with fog on looks broken)
- B: every new scene starts fogged
Waiting on it: nothing. A is built.

## T5 map import: how windows arrive in Universal VTT files
The format has no standard window field. The import reads a `windows` list (lines or `{bounds}`) and portals marked `window: true` or with a `type`/`kind` that contains "window". Everything else in `portals` comes in as a closed door.
- A: keep this (**recommended**)
- B: send a real exporter file that has windows, and the reader will be matched to it
Waiting on it: nothing.

## T5 review fix: imported walls are now multi-point rows
To keep a 1,500-wall map to a few hundred database rows, connected wall and window pieces are stored as one wall with
up to 200 points (`a: [x0, y0, x1, y1, x2, y2, …]`). Doors stay two-point. Clients older than this build drop those
rows as invalid, so an installed 1.4.0 desktop app at the same table would not see imported walls.
- A: ship it with the next release, and note it in the changelog: everyone on the table needs the new version (**recommended**)
- B: keep one row per wall piece, and accept a ~30 s import for big maps
**Decided 2026-12-09: A.** Next desktop build only after the whole plan (incl. cards and camp) is done; its changelog must say every table member needs the new version.
