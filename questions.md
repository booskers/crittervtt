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

## T6 encounter builder: difficulty bar
The bar is built in the builder (coloured bands per difficulty, a marker for the current total, labels under it). PLAN asks for an approved mockup; the built version stands in for it.
- A: approve as built (**recommended**)
- B: send changes to the look
Waiting on it: nothing.

## T6 encounter builder: one sheet per placed monster
Every placed creature gets its own NPC sheet ("Goblin 1", "Goblin 2", …) so HP and conditions are per creature. This adds sheets to the Library; undo removes them again.
- A: keep this (**recommended**)
- B: share one sheet per creature type (HP would then be shared)
Waiting on it: nothing.

## T6 encounter builder: rolled HP for 5e
The SRD stat blocks list average HP but no hit dice. "Rolled HP" picks the die from the size (Tiny d4 … Gargantuan d20), adds the CON modifier, and uses as many dice as give the listed average. Results stay close to the stat block.
- A: keep this (**recommended**)
- B: rolled HP only for creatures whose sheet has hit dice
Waiting on it: nothing.

FYI: the 5e budget is the "XP Budget per Character" table from SRD 5.2 (CC-BY-4.0), checked in the SRD 5.2 PDF. The old 2014 thresholds and the group multiplier (not in the SRD) are gone. PF2e budgets are from GM Core (ORC).

## T7 GM requests: a second owner tab puts the lobby away
Found while testing the GM request helper: opening the table in a second owner tab (or browser) can "put away" the open lobby on start (existing `reclaimLobby` behaviour when the tab's remembered lobby differs). Not caused by the new helper.
- A: leave it for now, look at it in a later pass (**recommended**)
- B: fix it on t7-shops now
Waiting on it: nothing.
