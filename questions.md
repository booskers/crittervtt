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
