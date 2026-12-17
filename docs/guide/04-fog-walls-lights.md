# Fog, walls and lights

This page shows the GM how to hide the map, build walls, doors and lights, import a ready-made map, and line the grid up with a map picture.

All controls here are for the owner and co-owners. Players see the result: fog, darkness, closed doors and light.

## Fog of war

Fog is per scene. It covers the map until you uncover it, and players cannot see tokens or the map under it. You control it in `GM tools`, tab `Map`, section `Fog of war`.

- `Fog is on` / `Fog is off`: the master switch for this scene.
- `Reveal`: drag a rectangle to uncover the map.
- `Hide`: drag a rectangle to cover the map again. A rectangle hidden this way stays hidden even from characters who could otherwise see it.
- `Cover everything` and `Reveal everything`.

Looks:

- `Colour` or `Greyed map`: fog either as a solid colour or as a greyed copy of the map.
- A colour input (title "Fog colour").
- A strength slider from 20 to 100 (title "Fog strength").

The scene keeps the last 300 reveal and hide rectangles. You see fog as a 55 percent shade where it covers players, so you still see the map.

![The Map tab of the GM tools with the Fog of war section](img/04-gm-fog.webp)

### Players see what their characters see

Tick `Each player sees what their characters see` and players see only what their own tokens can see. Walls block sight. A token counts as yours when you play it or it is on your character's sheet. Other players' characters stay visible in the fog while only open air lies between you.

`Sight range in squares` sets how far tokens see, from 0 to 200 (0 means no limit). Its longer label is `Sight range in the light (squares, 0 = no limit)`.

### See as players

`See as players` shows you darkness and fog as the players see them, through your own tokens (title "Shows you the darkness and fog the way players see them, through your own tokens"). The button then reads `Seeing as players`. The same button is on the scene builder bar.

## Dark scenes

A dark scene shows nothing except what lights, darkvision or a square around each character reveal. Use `Scene is dark` / `Scene is lit` in the `Map` tab, or `Dark scene` / `Lit scene` on the builder bar (moon and sun icons). The GM sees a lighter shade than players do, unless previewing with `See as players`.

Darkvision is read from a token's `dv` setting, or from the words "darkvision N" on the sheet, and is converted to squares by the table's feet per square. In practice that means D&D 5e, and any sheet that contains the word.

## The scene builder

The builder is the toolbar for walls, doors, windows and lights. Walls and lights show only while it is open, and players never see them.

1. Open `GM tools`, tab `Map`, and press `Open the scene builder`. A toast says "Scene builder: walls and lights show. Players don't see them."
2. Pick a tool and draw.
3. Press `Done`, or `Leave the scene builder`, when you are finished.

Tools on the builder bar:

| Tool | What it does |
|---|---|
| `Select` | Select and move walls and lights. Drag the end of a wall to bend it. |
| `Wall` | Stops movement, sight and light. |
| `Window` | Stops movement. Sight and light go through. |
| `Door` | A wall until opened. Anyone can double-click it. |
| `Light` | Click to place a light with the settings beside it. |
| `Drawings → walls` | Turns the drawings you have selected into walls of the kind picked here. |
| `Dark scene` / `Lit scene` | Toggles darkness. |
| `See as players` | Preview. |
| `Done` | Closes the builder. |

Drag with `Wall`, `Window` or `Door` to draw. Ends snap to the grid and to other walls. Walls can run on as one line with several corners. The builder remembers your last wall kind and light settings.

You can also turn drawings into walls from the board menu: right-click a drawing and choose `Turn into walls`.

![The scene builder with the wall tool active, walls, a door and a window](img/04-scene-builder.webp)

### Doors

A door is a wall until it opens. Anyone but a spectator can open or close one by double-clicking it, or by right-click and `Open the door` / `Close the door`. On a phone, hold your finger on the door to open the menu. A closed door blocks a token's path and sight; an open one does not.

### Lights

Click with the `Light` tool to place a light. Settings beside the tool:

- `Radius`: 0.5 to 60 squares (default 6).
- `Colour`: default warm orange.
- `Intensity`: 10 to 100 (default 85).
- Effect: `Flickering flame`, `Slow pulse` or `Steady`.

Walls cast shadows from every light. Lights tint the scene gently, and in dark scenes they cut holes in the darkness.

Other sources of light:

- A token aura of kind light (default colour warm yellow). A light aura on a token a player owns lights the scene too.
- Items equipped on a sheet's inventory, matched by name: sunrod 60 ft, lantern 60 ft, lamp 45 ft, torch 40 ft, candle 10 ft, and everburning, light stone, glowstone or luminous items 40 ft. Feet are converted to squares by the table's scale, with a minimum of 1. This only works for systems whose sheet has an inventory with an equipped flag.

## Import a Universal VTT map

You can import `.dd2vtt`, `.uvtt` and `.df2vtt` files made by tools like Dungeondraft. The file becomes a new scene with its picture, walls, doors, windows and lights. The scene is fully fogged and only you see it until you reveal it.

1. Open the scenes strip with the `Scenes` button on the rail.
2. Press `Import map` at the end of the strip. Pick a file.
3. In the `Import map` dialog, check the facts line, for example "From dungeon.dd2vtt: 40 × 30 squares, 120 walls, 8 doors, 4 windows, 12 lights."
4. Set `Scene name` (up to 30 characters, the file name by default).
5. Tick `Walls, doors and windows` (doors come in closed, and windows let sight and light through) and `Lights` (with radius and colour).
6. Press `Import as a new scene`. The button reads `Importing…` while it works.

Limits and messages:

- Files up to 60 MB. A bigger file gets a message to export at a lower resolution.
- A lobby holds 24 scenes at most.
- At most 400 pieces (walls, doors, windows and lights) are written. If the map has more, a warning says "This map is very detailed: only part of its walls and lights come in (400 of N pieces, doors first)." You cannot import the rest in parts.
- If the squares are very large or small, a toast warns that "the picture may not line up with the grid."
- Lights are set to flame when warm in colour, and steady otherwise.
- The file's ambient light and darkness setting is ignored, so a dark map does not set the scene dark. Line-of-sight objects come in as plain walls.
- The lobby owner and co-owners can import. A player gets "Only the GM can import maps." Here "GM" means owner or co-owner.

If something fails, you see messages such as "<file> isn't a map file Critter can read (Universal VTT: .dd2vtt, .uvtt, .df2vtt)." or "The picture in <file> can't be read." When the import works, a toast says "Imported <name> with N walls and N lights. Only you see it until you reveal it."

Press Ctrl+Z to undo an import. It removes the scene, its picture, its fog and anything you added to it. If you already revealed the scene, the toast says "Reveal another scene first, then undo the import."

## Align the grid to a map picture

If a scene has a background picture with its own grid, you can make Critter's grid match it.

1. Set a background in the scene settings first (see [Scenes and campaigns](11-scenes-and-campaigns.md)). Without one you get "Set a background map first, in the scene settings (GM tools › Map)."
2. In `GM tools`, tab `Map`, under `Map grid`, press `Align the grid to the map`. A toast says "Drag over one square of the map."
3. Drag over exactly one whole square of the map picture.

The picture is scaled and shifted so the grid fits it, and the scene's grid lines turn on. The scale can go from 10 to 400 percent. If more is needed, a toast says "The map needed more scaling than allowed; it is as close as it can get." When it works, you read "The grid now matches the map. Undo, or GM tools › Map › Reset the grid alignment, puts it back."

`Reset the grid alignment` returns the picture to how it was before, or to the standard placement. Without a background you see "This scene has no background map."

## See also

- [Map and tokens](03-map-and-tokens.md)
- [Scenes and campaigns](11-scenes-and-campaigns.md)
- [Turn order and fights](10-turn-order-and-fights.md)
- [Character sheets](06-character-sheets.md)
- [Saves, rewind and backups](12-saves-rewind-backups.md)
