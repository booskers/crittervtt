# Map and tokens

This page covers the board: the tool rail, selecting and moving tokens, drawing, measuring, elevation, following and the other things you do on the map during play.

## The tool rail

The rail on the left (labelled "Drawing tools") holds groups of tools. Click a group button to use the last tool you picked from it. Click it a second time, or right-click it, to open its flyout with the other tools. Your last choices are remembered, but every visit starts on `Select`.

| Group | Tools |
|---|---|
| `Select and move` | `Click`, `Rectangle`, `Lasso`, `Move the view` (pan) |
| Draw | Pen, Line, Arrow, Rectangle, Ellipse, Text, Eraser |
| Measure | Line, cone, circle |

Below the groups the rail has the token button, `Undo (Ctrl+Z)`, zoom, `Export the board as an image`, and for hosts `Clear the board` and `Scenes`.

Keys for the tools are V, H, P, L, A, R, O, T, E, M, C and B. Esc clears the selection and any measurement, closes pop-ups, and returns the fog, wall, light and grid-alignment tools to `Select`. When nothing is busy, Esc opens the `Critter VTT menu`. See [Keyboard shortcuts](20-keyboard-shortcuts.md).

![The tool rail with the Select flyout open](img/03-tool-rail.webp)

## What you may touch

| Role | Can move or change |
|---|---|
| Host (owner, co-owner) and solo | everything |
| Player | own drawings, own tokens, own cards |
| Spectator | nothing |

Walls, lights and notes can only be changed by the host. See [Joining a table](02-joining-a-table.md) for roles.

## Select and move

Pick a selection mode in the `Select and move` flyout. It is saved for next time.

- `Click`: click to select, drag empty board to pan.
- `Rectangle`: drag a rectangle to select.
- `Lasso`: drag a lasso to select.
- `Move the view`: pan with the hand.

Shift-click adds or removes a token from the selection. Alt-click picks one token out of a stack. Delete or Backspace deletes the selection. The flyout also has the checkbox `Follow whoever has the turn`, which centres your view on the token of whoever's turn it is (toast "Following <name>"). See [Turn order and fights](10-turn-order-and-fights.md).

On touch devices, drag moves a token and long-press on a token opens its menu with a buzz.

### The token button

The token button in the rail places tokens. Library entries and sheets can also be dragged onto the board; see [Character sheets](06-character-sheets.md) and [Compendium and items](08-compendium-and-items.md).

### Token menu

Right-click a token (or long-press on touch) to open its menu. It is where these actions live:

- `Target` / `Stop targeting`, and conditions (see [Turn order and fights](10-turn-order-and-fights.md));
- `Hide from players` / `Show to players` (GM);
- group actions: `Select <group>`, `Roll group initiative`, `Ungroup`;
- following: `Party follows …` (GM) or `Follow…` (players).

Double-click a token to open its sheet.

## Move a token

Drag a token to move it. If snapping is on, the token lands on the centre of a square. A token on a card mat snaps to half squares.

A single token you drag finds a path around walls, closed doors, windows and other tokens. You see the path as a dotted line with a ghost token and a distance label, and the token walks it when you let go. The walk replays on everyone's screen. Narrow gaps (under 0.8 of a token wide) count as closed. If you drop it on a blocked spot, it moves to the nearest open spot. If no path exists, a toast says "No way through: walls or tokens block that spot. Hold Alt to drag freely."

Hold Alt while dragging to drag freely, ignoring walls and tokens.

### Distance label

While you drag, a dashed ring marks where the token started and a pill shows the distance in the scene's unit. If the sheet gives a speed, the pill adds " of N <unit>" and, when you go past it, " · over speed" in red. A token that cannot move shows " · can't move" with the reason. Speed is read from the sheet for D&D 5e, Pathfinder 2e and Plain dice (`speed`, in feet) and for Savage Worlds (`pace`, in inches). Other systems show the distance only.

Conditions can change speed: grappled, restrained, paralyzed and similar conditions set it to 0, and exhaustion halves or zeroes it.

Scene settings control the unit, grid size, snapping and diagonal rule. See [Scenes and campaigns](11-scenes-and-campaigns.md).

### Keyboard movement

Press Tab after the board to reach `Tokens on the board`, a list with one button per token. Each button is read out like "Brannoc, column C, row 4", plus ", hidden from players" and elevation where they apply, and ", not yours to move" for tokens you cannot move.

- Arrow keys move the token one square. Walls and other tokens stop it as they do when dragging. A diagonal around a corner can fail with "<name> can't go there: something is in the way."
- Enter or Space opens its sheet, or says "This token has no sheet."
- Esc leaves the list.

Skip links at the top jump to the dice or the first token ("No tokens on the board yet."). Players see the tokens they can touch or that are not under fog. Moving a token by keyboard ends its following. This list is for keyboards and screen readers; on phones you use touch.

## Elevation

A token can be above or below the ground. Elevation is in the scene's unit and changes in steps of one square, up to 9999 either way.

- Select tokens, then press PageUp to raise or PageDown to lower them.
- Alt+wheel raises or lowers the token under the pointer, or the selection.
- Undo restores it.

A raised token is drawn higher and 16 percent larger, with a shadow on its true square. A token below ground is drawn up to 26 percent smaller. A badge on the token edge reads `↑ N` above ground and `↓ N` below. With reduced motion, lift and size changes are off. The measure tools count height. Daggerheart tables use range bands (`Melee`, `Very close`, `Close`, `Far`, `Very far`) where other systems use units. There is no keyboard path for elevation on phones.

## Follow the leader

A token can walk behind another, and the party then replays the leader's path in marching order. This works in every system.

1. Open the token menu of the follower. Players use `Follow…` on their own tokens. The GM uses `Party follows …`, which can work on several selected tokens at once.
2. Choose `Walk behind…`, then the token to follow. `Stop following` ends it.
3. Move the leader. Followers walk the leader's path, staggered 320 ms by order.

Rules:

- Chains do not exist. Picking a follower as a leader makes the token follow the root leader.
- A token cannot walk behind its own follower (toast "A token can't walk behind its own follower."). Toasts say "Following X." or "The party follows X."
- Followers show a chain badge.
- Moving a follower by hand, or by keyboard, ends its following.
- Following holds still while a turn order runs and catches up when it stops.
- The leader's menu has `Followed by` (GM: `Party follows`) with rows you can drag to change the marching order, or reorder with the arrow keys. The first follower sets off first. Each row has an unlink button.
- The page of whoever plays the follower writes the replay, and the GM writes it for tokens nobody plays. When a leader token is gone, only the owner (or a co-owner when the owner is away) clears the follow, so a player may see a stale chain badge until then.

## Draw

The Draw tools make shapes everyone can see. Use the `Line style` popup (opens from the Draw group) to set:

- `Brush`: Pen, Marker, Pencil, `Ink brush`, Highlighter, Spray.
- `Colour`: swatches or `Any colour`.
- Size 1 to 40 and opacity 10 to 100.
- `Pen pressure from a graphics tablet`.
- `Fill shapes`.

Picking a colour while you have non-token shapes selected recolours them (undoable). Hold Shift to constrain squares and circles and to snap lines to 45 degrees. The eraser removes the top shape under it, but not cards.

The Text tool opens an inline editor where you click. Enter commits, Shift+Enter starts a new line, Esc cancels, and clicking elsewhere commits. Text holds up to 2000 characters, and an empty edit deletes the text. Double-click your own text to edit it.

Limits: pen strokes up to 8000 points, tokens of radius 6 to 200, and text size 2 to 400. The table syncs up to 1000 shapes. If the table is full, a toast says "The table is full. Clear the board to make room."

### Board menu

Right-click (or long-press) a non-token shape for its menu, which can include `Read it` (a note), `Edit the text`, `Copy into my notes` (not for spectators), `Close the door` / `Open the door`, `Bring to the front`, `Turn into walls` (host, drawings) and `Delete`. Tokens and cards open their own menus.

## View and zoom

- Wheel scrolls the board. Ctrl or Cmd with the wheel zooms, from 0.1 to 8.
- Hold Space and drag, or drag with the middle or right button, to pan.
- On touch, pinch to zoom, double-tap empty board to zoom in 1.8 times, and tap with two fingers to zoom out.
- The buttons `Zoom in`, `Zoom out` and the percentage (title "Reset zoom to 100%") are on the rail.

Double-click also toggles a door, turns a card, edits text, or reads a pinned note.

## Undo

`Undo (Ctrl+Z)` steps back up to 100 changes. A toast says "Undone: <what>" or "Nothing to undo." If a card has since left the board, the toast says "That card has left the board since: nothing to undo for it."

## Measure

The Measure group has a line (M), a cone (C) and a circle (B). Drag from where it starts. Everyone sees your measurement live, and tokens inside it light up for everyone. The label shows the distance, `radius` for circles, `cone · N°` for cones and the number of tokens inside.

- Line and circle snap to square centres when snapping is on. The cone does not snap.
- While you measure a cone, scroll to widen or narrow it in steps of 5 degrees, from 10 to 180 (default 53). A toast shows "Cone N°".
- `Clear the measurement` or Esc removes it.
- Measures count height, so elevation changes distance.

## Pings

Press and hold on the board for 0.6 seconds to ping. See [Joining a table](02-joining-a-table.md).

## Hide things from players: the GM layer

The GM layer holds things only the GM sees.

- In `GM tools`, tab `Map`, tick `What I draw or place is hidden from players`. New drawings and tokens are then GM-only. Toasts say "New drawings and tokens are only for you." and "New drawings and tokens are for everyone."
- To hide one token, right-click it and choose `Hide from players`. `Show to players` brings it back.

Hidden things look faded to you.

## Health bars and auras

A bar above a token shows its hit points: green above 50 percent, amber above 25 percent and red below. The bars of characters are public. The bar of a monster or NPC shows only to the lobby owner and whoever plays it. Each system reads its own sheet fields (for example Shadowrun uses 8 plus half Body minus damage, and Vampire uses Stamina plus 3 minus damage).

An aura is a ring or glow around a token. A light aura is a soft glow. Other auras are a dashed ring with a fill. Tokens inside an aura glow in its colour. A light aura on a token a player owns also lights a dark scene (see [Fog, walls and lights](04-fog-walls-lights.md)). Whoever edits the token sets the aura.

## Conditions on tokens

Conditions appear as round badges on a token (up to 7, then `+N`). You change them in the token menu or on the sheet. The conditions, their durations and how they change rolls are on [Turn order and fights](10-turn-order-and-fights.md).

## Enemy groups

Tie tokens together so they move as one and roll initiative once.

1. Select tokens with a rectangle or lasso.
2. In `GM tools`, tab `Groups`, press `Group N tokens` (or `Group selected`).
3. Name the group (up to 30 characters). If you leave the name empty, the common name of the tokens plus an "s" is used, or `Group name`.

Each group in the list has `Select`, `Initiative` and `Ungroup`. The token menu has the same as `Select <group>`, `Roll group initiative` ("One roll for the whole group") and `Ungroup` ("The tokens stay where they are"). The group's turn entry is named after the group with its count and uses the first token's sheet initiative. Rolling it starts the fight if you have not. Only the GM groups and rolls. If no group exists, the tab says "No groups on the board yet." See [Turn order and fights](10-turn-order-and-fights.md).

## Sheet pictures and who plays what

A sheet's picture shows on its token and in chat roll cards. Use the picture button on the sheet (title "Choose a picture for this sheet"), crop it in the `Place the portrait` dialog, and use `Remove the picture` to clear it. Source files can be up to 25 MB. Pictures are saved as a 256 px picture with a 64 px thumbnail.

The GM chooses who plays a sheet with `Played by <name>` on the sheet ("Who plays this sheet: they can open, change and roll it"). When you hand a character to another player, its tokens take that player's colour.

## Export the board as an image

The rail button `Export the board as an image` opens a menu with `PNG image` (sharp lines, larger file) and `JPEG image` (smaller file). The file is named `critter-<lobby>.png` or `.jpg` and includes the table colour.

Toasts you may see: "The board is empty. Draw something first.", "The board is too large to export. Try clearing some drawings." and "Saved <file>". If downloads are not available, the `Your board` dialog says to right-click the image (or long-press on a phone) and save it.

## Clear the board

Host only. `Clear the board` opens a dialog titled "Pick what to delete. Undo brings it back."

1. Choose the scope: `This scene` or `All scenes`.
2. Optionally tick `Only what's on the GM layer`.
3. Tick the categories: Drawings, Text, Enemy and NPC tokens, Player tokens, Walls and doors, Lights, Notes, Fog. Counts are shown. Drawings and Text are ticked at first. Cards are not affected.
4. Press `Delete N things`, `Delete the fog` or the button that says `Nothing picked`.

Toasts: "Deleted N things." or "Fog reset." The button is hidden for players, who would otherwise get "Only the lobby owner can clear the board."

## Cards on the board

Dragging a card over the tray hands it to your hand, and deleting a selected card sends it back to the deck. See [Cards](15-cards.md). Dragging shapes over the Notes window copies them into notes.

## See also

- [Fog, walls and lights](04-fog-walls-lights.md)
- [Scenes and campaigns](11-scenes-and-campaigns.md)
- [Turn order and fights](10-turn-order-and-fights.md)
- [Character sheets](06-character-sheets.md)
- [Cards](15-cards.md)
- [Keyboard shortcuts](20-keyboard-shortcuts.md)
