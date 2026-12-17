# Character sheets

This page explains sheets as documents: what kinds exist, who can see and change them, how they sit in windows, carry pictures, roll dice and become tokens.

Per-system layouts and rules are on [Game systems](07-game-systems.md). Finding sheets in the Library, items, classes and importing content are on [Compendium and items](08-compendium-and-items.md). Who plays which character is set when people join; see [Joining a table](02-joining-a-table.md).

## Kinds of sheet

Every sheet belongs to one game system and has one kind.

| Kind | Icon | Notes |
|---|---|---|
| Character | id-card | One per player, plus extras. Can be linked to your bar. |
| NPC | hooded-figure | Monster or adversary stat block. The GM can share it with players. |
| Item | open-treasure-chest | Weapons, armour, gear. Lives in inventories. |
| Class | scroll-quill | Called Occupation, Playbook, Clan or Archetype in some systems. |
| Spell | spell-book | Called Domain cards, Powers or Rituals in some systems. |
| Feature | upgrade | Called Feats, Moves, Stunts, Edges and so on. |
| Origin | family-tree | Ancestries, backgrounds, heritages and the like. |

Some systems lack some kinds, and the matching Library tabs and sheet boxes are then hidden. The per-system labels are in the table on [Game systems](07-game-systems.md).

A sheet window carries the label "<Kind> sheet" for screen readers.

## Who can do what

| Action | GM / lobby owner | Player, own sheet | Player, another's sheet | Spectator |
|---|---|---|---|---|
| See a character | all | own | only if shared with you | no sheet is made |
| See an NPC | all | only if `Shared with players` | same | same |
| See an item, class, spell, feature, origin | all | all | all | all |
| Edit | all | own | no | no |
| Add NPCs, items, classes to the Library | yes | no | no | no |
| Content import, party level-up, SRD copy to table | yes | no | no | no |

Fields are read-only when you may look but not edit. A player who tries to open an NPC that is not shared sees "Only the lobby owner can open that sheet." A player who tries to add NPCs, items or classes sees "Only the lobby owner can add NPCs, items and classes."

In a solo table (no lobby) you own everything. Sheets are kept in the browser, there is no player list, and so no assign menu and no sharing switch. In a lobby, sheets are saved to the table about 1.2 seconds after you stop typing. If two people edit the same sheet at once, their changes are merged field by field.

## Your base character

Everyone who sits at the table as owner, co-owner or player gets one blank character sheet per game system, made once. The bar button `Sheet` opens it. Spectators get none. If the bar button has nothing linked, it switches the Library to the Characters tab with the toast "No sheet is linked. Click the link symbol on one of your characters, or make a new one." With no profile yet it opens the seat card, and in a shared table without a lobby it opens the lobby card.

## Making a character

Open the Library and press `New or import` at the bottom.

- `Create a character` starts the step-by-step creator for the table's system. See [Compendium and items](08-compendium-and-items.md) and [Game systems](07-game-systems.md).
- `A blank character sheet` makes an empty sheet. The first one is named after your profile name and linked to your bar. Later ones are named "New character".
- `Import a file or PDF` (or `Import a file` where PDFs do not apply) loads a saved sheet or fills one from a fillable PDF.
- `From Foundry or D&D Beyond` brings in a character from another tool.

Players can use these on the Characters tab. The GM can also add NPCs and the other kinds.

## Linking a sheet to your bar

A linked character gets its own button in the window bar. You can link several.

- Use the link symbol on a Library card or in the sheet header. Its title reads "Not linked. Click to give it a button in your bar." and, once linked, "Linked: it has its own button in your bar. Click to unlink."
- The GM or the sheet's owner can link and unlink.
- Right-click the bar button for `Open the sheet` or `Close the sheet`, and `Unlink from the bar`.

NPCs can be pinned to the bar instead. The pin button reads "Click to give this NPC a button in your bar." and then "In your bar. Click to take it off." (`Take it off my bar` in the bar menu). The GM, or a player the NPC is given to, can pin it. Pins are kept in your browser for each table, up to 24.

## The sheet window

Each sheet opens in its own floating window. You can drag it by the header, resize it from the corner grip and double-click the header to reset it. The position is remembered per window. A second and later sheet window opens 26 pixels offset from the last.

- A card for an embedded item, spell or feature opens beside its parent sheet (not on phones). Closing the parent closes its cards.
- If the sheet changes remotely while you are working in its window, the refresh waits until you leave the window.
- A window can be popped out into its own window with the pop-out button (title "Pop out into its own window") and returned with "Put it back into the table". This uses a Document Picture-in-Picture window, one at a time; further windows open as plain popups. If the browser cannot do it, a toast says "Windows can't pop out here. Move and resize it instead."
- On phones the window fills the screen and cannot be dragged or resized, and pop-out is usually unavailable.

<!-- screenshot: a dnd5e character sheet window with header buttons, conditions box and a roll button highlighted -->

### Layout of the sheet body

A character sheet is built top to bottom: portrait, the system's own layout (with the conditions box under the header), classes, origins (if the system has them), features, spells, inventory. An NPC shows portrait, stat block, features, spells and inventory. Phones show a single column.

Sheets keep within these limits: up to 120 entries in a list, 500 keys in a group, 5 levels of nesting, 4000 characters in a text field, and names up to 60 characters. Longer content is cut when saved, so very large imports can lose entries.

## Sheet header

The header holds the sheet's name, the link or pin button, the portrait button, the level-up button for characters, and a menu button (label "More: export, import, turn order").

The menu offers:
- `Add to the turn order`
- `Put a token on the board`
- `Export as a file`
- `Import a file or PDF` on characters, `Import a file` on other kinds
- `From Foundry or D&D Beyond` on D&D 5e characters and, for the GM, NPCs; `From Foundry VTT` on Pathfinder 2e and Daggerheart characters
- `Character creator` (hint "Start this sheet over, step by step")

The other eight systems offer only the file and PDF import.

NPC sheets show a switch `Shared with players` / `Only you see this` (title "Let players open and roll this NPC"). Only the GM sees it.

## Giving a sheet to someone

The GM can hand a character or NPC to a person with the menu `Played by <name>` on the Library card or in the sheet header (title "Who plays this sheet: they can open, change and roll it"). The toast reads "<name> is now played by <you or name>." Handing over a character also links it to the new player's bar if they have none yet, and recolours its tokens to that player's colour.

## Sheet picture

Each sheet can carry a picture, shown on the sheet, on its tokens and next to its rolls in the chat.

1. Press the portrait button (title "Choose a picture for this sheet"; "Sheet picture" when read-only).
2. Pick an image up to 25 MB.
3. Place it in the circle crop dialog `Place the portrait`.
4. To remove it, press `Remove the picture`.

The picture is cropped square and stored at 256 pixels (about 110 kB at most), plus a 64 pixel copy that travels with each chat roll. A file that cannot be read shows "That picture could not be read."

The hint on the sheet reads "Rolls from this sheet, or with its token selected, show this picture and its name in the chat. Its tokens use it too."

## Rolling from a sheet

Roll buttons on a sheet apply the sheet's numbers and its conditions. On a phone the window closes after the roll so you see the dice. The chat entry shows the sheet's name (up to 30 characters) and picture.

Conditions are kept in a `Conditions` box under the header, or from a token's right-click menu `Conditions` (hint "Mark poisoned, prone and the like"). Their text reads "These are saved on the sheet, and its rolls take them into account." Conditions can give advantage, penalties, fewer dice or an automatic failure to that sheet's rolls. This works on characters and NPCs.

## Items on sheets

The inventory box on a sheet lists item rows with a drag handle, an equip button, the name (opens the item), a quantity, roll buttons and a remove button. Dropping items and equipment effects are explained in [Compendium and items](08-compendium-and-items.md).

Right-click an inventory row for `Open`, `Equip` or `Unequip`, `Roll: <label>` and `Remove from the sheet` (it asks "Click again to remove").

## PDF sheets

You can fill a character sheet from a fillable PDF in any of the 11 systems.

1. Open the Library and choose `New or import`, then `Import a file or PDF`. Or use the sheet's menu `Import a file or PDF`. The GM or the sheet's owner can do this.
2. Pick a PDF up to 30 MB. The toast reads "Reading the PDF...".
3. In the review window `Fill from PDF`, check each row. The table has columns for the sheet field, the value and the field it came from in the PDF. Edit a value or pick a different PDF field. Clear a value to skip it.
4. Choose the sheet in `Sheet to fill`: any character you may edit, or `A new character`.
5. Optionally tick `Add the <n> unmatched field(s) to <notes label>` to keep the leftovers in the sheet's notes or features area.
6. Press `Fill the sheet`.

The hint at the top reads "<file>: <n> filled field(s) found, <n> matched to the <System> sheet. Check the values and fix where they come from, then fill the sheet." `Show every sheet field` lists every field, not only the matched ones. Your choices of which PDF field fits which sheet field are remembered per system.

Notes:
- Only fillable (form) PDFs work. A flat or scanned PDF shows "<file> has no form fields to read." and the advice to type the values or get the fillable version. Scanned sheets are not read by text recognition.
- A password-protected PDF shows "That PDF is password protected. Save an unlocked copy and try again."
- The PDF reader is downloaded from the internet when you first use it. Offline it fails with "Couldn't load the PDF reader. Check your connection and try again."
- For D&D 5e the import works out the proficiency bonus from the printed bonuses, splits damage such as "1d8 piercing" into dice and type, and folds coins, languages and spellcasting text into Equipment and Features.
- PDFs fill character sheets only. NPCs, items and classes load from Critter VTT `.json` files.

## Export and import as a file

- `Export as a file` downloads `critter-<system>-<kind>-<name>.json`. Anyone who can see the sheet can export it. The Library card's right-click menu has the same command.
- Importing a file into a sheet checks that the kind and system match: "That file is <kind>, not <kind>." or "That sheet is for X." A character file may load into an NPC sheet.
- A JSON file may be up to 12 MB ("That file is too big to be a sheet.").
- In the Library, importing a character replaces your existing sheet of that system ("Loaded <name>."). Otherwise it creates a new sheet. A sheet from another system is stored and shows when the table plays that system.
- Older Critboard files still load.

Bringing a character from Foundry VTT or D&D Beyond is covered on [Compendium and items](08-compendium-and-items.md).

## Tokens from sheets

A character or NPC can be put on the board as a token.

- Press `To board` on a Library card.
- Use the sheet menu `Put a token on the board`.
- Right-click a card and pick `Put on the board`.
- Drag a card onto the board.
- Press `Your token` on the board toolbar (drag it onto the board, or click to place it in the middle). Its title reads "Your token: <name>. Drag it onto the board, or click to place it in the middle." With no linked character it reads "No character sheet is linked, so there's no token to place. Link one in the Library."

The token snaps to the grid, is half a square in radius, and takes the owner's colour and the sheet's picture. A character has one token: placing it again moves it. An NPC can field a crowd of tokens. Placing a token can be undone. See [Map and tokens](03-map-and-tokens.md) for moving tokens.

Dragging a character or NPC into the turn window adds it to the initiative. See [Turn order and fights](10-turn-order-and-fights.md). The GM can drag an SRD creature onto the board or the turn window and it becomes a table NPC first.

### Token right-click menu

Right-click (or long-press on a phone) a token. Which entries appear depends on who owns it.

- `Open NPC sheet` or `Open character sheet`, and `Roll initiative`.
- `Target` or `Stop targeting` (hint "Your next roll can be applied to this token"; key T; not on phones).
- For groups (GM): `Select <group>`, `Roll group initiative`, `Ungroup`.
- Following: `Party follows ...` (GM), `Follow...` (player), `Walk behind...`, `Stop following`. The marching-order list can be reordered by dragging its grip or with the arrow keys.
- `Conditions`.
- `Aura or light`: a kind (an aura that lights up tokens inside, or a light that shines through fog), a radius from 0.5 to 30 squares, a colour and `Remove`. Defaults: aura 2 squares, light a warm yellow.
- Elevation: `Raise this token by one square`, `Lower this token by one square`, labelled `Ground level`, an up number or a down number.
- `Hide from players` or `Show to players` (GM).
- `Remove from the board` (hint "The sheet stays in the Library").

If nothing applies, the menu says "This token belongs to someone else."

## Dropping things on the board

- `.dd2vtt`, `.uvtt` and `.df2vtt` map files (GM only). Others see "Only .dd2vtt/.uvtt/.df2vtt maps can be dropped here."
- A character or NPC card places a token.
- A chat roll dragged onto a token applies its total as damage.

Touch drag may not work for these on phones and tablets. Use the buttons instead.

## Adding a sheet to the turn order

`Add to the turn order` (sheet menu), `To turns` (Library card) and the card's right-click menu put the sheet into the initiative. The system's initiative roll is made, a fixed value is taken, or the entry is added with none. If no fight is running, players see "Initiative opens when the lobby owner starts a fight." Only the GM or the sheet's owner can do this.

## See also

- [Game systems](07-game-systems.md)
- [Compendium and items](08-compendium-and-items.md)
- [Dice and rolls](05-dice-and-rolls.md)
- [Map and tokens](03-map-and-tokens.md)
- [Turn order and fights](10-turn-order-and-fights.md)
- [Joining a table](02-joining-a-table.md)
