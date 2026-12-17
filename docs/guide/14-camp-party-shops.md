# Camp, party, shops and loot

The GM can send the party to a Camp scene to rest and talk, and use the Party window for the shared purse, shops and loot.

## Camp

Camp is a side-on paper-stage scene where characters stand, sit, sleep, cheer and wave. It draws with three.js and needs WebGL. Without it a toast says "This device can't draw the camp (no WebGL)." and a missing library gives "The camp needs three.js, which hasn't loaded. Check your connection."

### Open and send

- GM: the `Camp` button (flame icon) on the main bar is always visible. A click opens the `Camps` window. The `Critter VTT menu` has a `Camp` item as well, and the DM popover has a `Camp` tab with shortcuts.
- Players: the `Camp` button appears only while the party is at a camp. A pip shows and the button pings for 6 seconds when the GM sends the party. A click toggles between camp and map.
- On phones and tablets a `More` button (aria-label "More camp actions") holds Edit, Send the party here, and Back to the map or Close the preview.

Sending the party needs a lobby. Players cannot leave the party's camp for good; they switch with `Map` in the camp bar or `Camp` on the main bar.

### The Camps window

`Camps` lists the table's camps. The GM can send, edit, delete and create here.

- A banner "The party is at <name>" has `Back to the map`.
- Each row shows "Last used", `Send the party here` (or "The party is here"), `Edit` and a delete icon. Deleting asks `Delete the camp "<name>" and its own pictures?`.
- The footer has a select "Start the new camp from" (Forest camp, Tavern, Road, Dungeon, An empty stage) and `Create`.

A camp can link to a map scene. The default camp is the one linked to the live scene, then the last used, then the newest.

Limits: 24 camps per table, 80 pieces per set, 16 free lights per set, camp names of 40 characters, 10 characters on stage.

![A camp stage at night with the party round the fire and the camp bar on top](img/14-camp.webp)

### The camp bar

| Control | Who | What it does |
|---|---|---|
| `Quality` (Auto, Full, Light) | everyone | Light has fewer blur steps and no shadows. Stored on your device. |
| `Map` | players | Back to the board |
| `Actions` | players | Pose menu |
| `Rest` | GM | Call a rest |
| `People` | GM | Who is on stage |
| `Edit` | GM | Open the set drawer |
| `Send the party here` | GM, while previewing | Takes the party to this camp |
| `Back to the map` or `Close the preview` | GM | Leave the camp |
| `Done` | GM, in edit mode | Close the drawer |

The view fades in about one second (200 ms with reduced motion). On desktop, moving the pointer leans the camera a little.

### Edit a camp (GM)

`Edit` opens a drawer with four tabs: `Pieces`, `Selected`, `Lights`, `Look`. The party sees every change while it is at the camp. Otherwise the drawer says "Editing: the party is not here, so this is a preview." Changes save about one second after you make them.

- `Pieces`: click a piece to add it, or tap it on touch screens and then drag it on the stage. Built-in backdrops are Night sky, Dusk sky, Day sky, Tavern wall and Dungeon wall. Props include trees, rocks, a tent, a campfire, a table, barrels, a cart and more. Campfire, torch, lantern, candle and window bring their own light. Under "Your own pictures", use `Upload a picture...` or `Draw a piece...`, or tick "Use the upload as the backdrop". Pictures with a transparent background look best.
- `Selected`: Size, Layer (Far, Middle, Stage, Front), Depth, Lift and Mirror, plus a light's Colour, Brightness and Reach. `Duplicate` and `Remove` act on the picked piece.
- `Lights`: add a `Point light`, `Spotlight` or `Window light`. Each has Colour, Brightness (0 to 8), Reach (1 to 30), Flicker (0 to 1) and Depth. Spotlights have Cone (5 to 80) and windows have Width and Height.
- `Look`: Name, Mood (Night, Dusk, Day, Indoors, Storm), Backdrop, Floor colour, Tint (Mood default, Sepia, Blood moon, Dream, Faded, Own colour), Focus layer and Blur (0 to 1).

On the stage: the mouse wheel resizes the picked piece, Shift+wheel moves it nearer or further, arrow keys move it, and Delete removes it.

The drawing dialog is a 512 by 512 canvas with brush colour, Brush size (2 to 80), Eraser, Clear, Cancel and `Add to the set`. Esc closes it.

Picture limits: 1.5 MB per picture, 12 MB of pictures per table, files up to 25 MB, formats jpeg, png and webp. A toast tells you when something is too large or the browser has no room left.

### Characters in camp

A character stands in camp as its round token until it has a camp picture.

1. Open the character sheet and click `Add a camp picture` (or `Camp picture` when it already has one).
2. Choose `Upload`, `Draw` or `Use the portrait`. `Remove the camp picture` clears it.
3. A picture with a transparent background is used as is. Anything else goes to `Cut it out` with `Magic wand`, `Eraser`, `Restore` and `Undo`, Tolerance from 4 to 80, then `Next`.
4. Set "How tall is it?" from 40 to 400 cm. The grey figure is 1.75 m and the bottom of the picture is where the feet stand. Press `Save`.

Whoever can edit the sheet can set the picture. The camp also offers `Make a camp picture` as a prompt for characters without one.

### Poses, moving and speech

- Tap a character, or press `Actions`, to open the menu "Camp actions". Poses are Stand, Sit, Sleep, Cheer and Wave. Players act for their own characters and the GM for anyone.
- Drag a character to move it along the stage. Positions are synced per person.
- Chat lines rise over the speaker as speech bubbles for 4 seconds plus a little per character, at most 10 seconds. Lines older than 15 seconds are skipped and whispers are quieter. Players speak through their own character and the GM through the newest visitor.

### People (GM)

`People` lists who is on stage. "Add a character or NPC" searches by name. You can also drag a sheet from the Library onto the camp. Visitors are NPCs; `Send away` removes one, and the toast says "<name> comes into camp." when one arrives. The window's X for a party member is titled "Take <name> out of the camp".

### Rest

The GM calls a rest from `Rest` in the camp bar or from the DM popover `Camp` tab. A rest works anywhere; it does not need a camp. The short rest uses an hourglass and the long rest a moon.

Every player then gets a dialog named after the rest with the text "The GM calls a rest." and a checkbox per character. `Recover` applies the changes and `Not now` skips it. Requests older than 5 minutes are ignored, and only changed fields are written. Both the call and the recovery are logged in the chat from "Camp".

| System | Rest choices |
|---|---|
| D&D 5e | Short rest (spend Hit Dice from the sheet), Long rest (full hit points, temporary hit points and death saves cleared) |
| Pathfinder 2e | 10-minute rest (Refocus and Treat Wounds, rolled from the sheet), Rest for the night (Constitution modifier times level in hit points, at least the level) |
| Daggerheart | Short rest (clear 1d4 + tier Hit Points and 1d4 + tier Stress), Long rest (clear all Hit Points and Stress) |
| Call of Cthulhu | A day of rest (regain 1 hit point) |
| Shadowrun | A night's sleep (the Stun track clears) |
| Plain dice, PbtA | A full rest (hit points back to full) |
| Blades, Vampire, Savage Worlds, Fate | Rest. The sheet does not change; the table decides what it restores. |

## Party window

The `Party` button (coins icon) on the main bar opens the `Party` window. It has the tabs `Purse`, `Shop` and `Loot`. `Loot` is for the GM only. Arrow keys move between tabs. The GM can also reach it from the DM popover `Tools` tab under `More`.

Players see the tooltip "The party purse", or "The <shop> is open: the party purse and the shop", and an `Open` pip while a shop is open.

### Purse

The GM sets the money with one number field per coin. The `Unclaimed` list holds items nobody has taken. A player presses `Claim` (title "Put <item> on <sheet name>") to move one onto their sheet. The GM can remove one with the X, titled "Take it out of the purse". Claiming needs a claimed character: "Make or claim a character first: claimed things go on your sheet."

Money differs by system:

| System | Money |
|---|---|
| D&D 5e | cp, sp, ep, gp, pp |
| Pathfinder 2e | cp, sp, gp, pp |
| Daggerheart | Gold: handfuls, bags and chests (1, 10 and 100) |
| Call of Cthulhu, Vampire | Cash ($) |
| Plain dice | Money |
| Shadowrun | Nuyen |
| Blades | Coin |
| PbtA, Savage Worlds, Fate | none until the GM names it |

On a system without money, the Purse asks "What does this table pay with?". Type a name of up to 20 characters and press `Save`. Until then Shop and Loot say "Name the money first." and players see "No money yet."

### Shop

Players see the open shop, their wallet, each item with its price and stock ("<n> left" or "sold out"), and `Buy`. `Sell` rows let them sell items back; dragging an item from a sheet onto the list also sells. A shop that buys nothing says "<shop> doesn't buy anything."

The GM has a switch between `Setup` and `Live`.

- `Live`: pick the shop in "Shop to open" and press `Open the shop` or `Close the shop`. Only one shop is open at a time. The "Sales" list shows the latest eight sales, each with `Undo`. Undo returns the money, takes the item off the sheet and restores the stock.
- `Setup`: pick a shop in "Shop to set up", then `New shop` or `Delete`. Fields are Shop name (up to 40 characters), "Markup (+) or discount (-) %" from -90 to 500, and "Buys back at" with a percentage from 0 to 100 (default 50, off means the shop buys nothing). Item rows have a name (up to 60), a price and a stock (empty means unlimited). `Add item` adds one, or drag items in from the Library.

Limits: 12 shops, 80 items per shop, prices up to 99,999,999. An item from another system is refused: "That item belongs to <System>."

### Loot (GM)

1. In the field "Coins, split evenly over <names>" type the coins, for example `120 gp 5 sp` in D&D 5e or Pathfinder 2e, `3 bags 4 handfuls` in Daggerheart, or `40` elsewhere.
2. Untick characters that do not share the coins.
3. Add items by dropping them from the Library or a sheet, or type a name and press Enter. A loot list takes up to 60 items.
4. Press `Hand out`. The coins go to the party, the remainder and the items go to the purse, and a loot card appears in the chat. Items dragged from a sheet leave that sheet.

A toast warns "Add coins or items to the loot first." when the list is empty.

When a player claims or buys, the GM's page carries out the change. The row says "Waiting for the GM..." with `Cancel`.

## See also

- [Character sheets](06-character-sheets.md)
- [Compendium and items](08-compendium-and-items.md)
- [Game systems](07-game-systems.md)
- [Scenes and campaigns](11-scenes-and-campaigns.md)
- [Chat, notes and handouts](09-chat-notes-handouts.md)
