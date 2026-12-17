# Scenes and campaigns

This page is for the GM. It covers scenes, how you reveal them to players, scene settings, campaign titles, play sessions, the players list and the other things in the GM tools window.

## Scenes

A scene is one map with its own drawings, tokens, fog, background and settings. A lobby holds up to 24 scenes ("A lobby holds up to 24 scenes."). Scene names can be up to 30 characters.

Players always see the live scene. You can work in a different scene while the players stay where they are. Only the owner and co-owners can do this.

- `Main` is where every table starts and cannot be deleted. Rename it or clear what is on it instead.
- The scene the players are looking at cannot be deleted. Reveal another one first.
- Duplicate copies the shapes (not cards), the fog and the background, and names the new scene "(copy)".

Toasts tell you where you are: "New scene. Only you see it until you reveal it.", "You're working in X. The players still see Y." and "Back with the players in X."

### The scenes strip

The `Scenes` button on the rail opens a strip of scene cards. Its state is remembered. Each card shows a thumbnail of the scene, refreshed about every 1.2 seconds, and badges: `Live`, `You` and `Fog`.

- Click a thumbnail to work in that scene (title "Work in this scene (the players stay where they are)"). On the one you are in, the title is "You are here"; on the live one while you are elsewhere, "Go back to the players".
- Double-click the title to rename the scene.
- Drag cards to reorder them.
- The `⋯` menu on a card has `Settings`, `Rename`, `Duplicate`, `Move up` and `Move down`.
- The trash button asks `Delete X?` with `Delete` or `Keep`. Ctrl+Z brings it back.
- The footer has `+ New scene`, `Import map` (see [Fog, walls and lights](04-fog-walls-lights.md)), `Encounter` ("Build an encounter for this scene") and the `Reveal with` select.

Undo covers new, rename, move, delete and duplicate.

![The scenes strip with the live scene, a previewed scene and the footer buttons](img/11-scenes.webp)

### Reveal a scene

Press `Reveal` on a card (title "Show X to everyone with: <transition>") to bring the players to a scene. While you preview a scene, a bar at the top (`Scene preview`) says "Only you see <scene> · players see <live>". It has a transition select, `Reveal to everyone` (it reads `Revealing…` while it runs) and `Back to the players`.

Transitions:

| Name | Look |
|---|---|
| `Fade to black` | Fade out and in (default). |
| `Curtain call` | A stage curtain. |
| `Fiery swoop` | A wave of fire. |
| `Straight cut` | An instant cut. |

Players see a plaque with the scene name, and sounds play at the dice volume. With reduced motion, the longer transitions become fades. If a player's tab is hidden, it cuts. Your choice is remembered.

## Scene settings

Open them from the card menu `Settings` (title "Table colour, background and token movement for this scene"), or from `GM tools`, tab `Map`, under `Scenes`, with `Scene settings`. The dialog `Scene settings · <scene>` has three parts. A note says either "The players see this scene now: they see changes as soon as you save." or "The players don't see this scene yet. They get these settings when you reveal it." Press `Save scene` (toast "<scene> saved.") or `Cancel`. Saving can be undone.

### Table colour

The surface under the board. Without grid lines, a fine dot marks every square's corner.

- A colour picker, with `Use the default colour`.
- `Grid lines`: draw the grid.
- `Card mat` (title "Plain felt, no background or grid; cards snap to half squares"). See [Cards](15-cards.md).

### Table background

Everyone looking at this scene sees the picture behind the board.

1. Press `Choose image` (or `Change image`). Pictures up to 25 MB work. Larger ones get "That picture is over 25 MB. Choose a smaller one."
2. Pick a placement: `Fill the screen`, `Fit inside the screen`, `Repeat as tiles` or `Pin to the board, moves with the map`.
3. Set `Size` or `Zoom` from 10 to 400, and `Darken` from 0 to 90.
4. For a pinned map, `Move it to my view` places the picture where you are looking.

`Remove` clears it. In solo play a picture that is too large to keep in the browser shows until you reload. The picture is shrunk to a JPEG in up to 7 chunks before it is stored. Others see the settings read-only.

### Token movement

"A token is one square wide." Turn on `Grid lines` to see the squares.

- `Show the distance while moving a token`
- `Snap tokens to squares`
- `Measure in`: `Squares`, `Feet`, `Metres`, `Yards`, `Inches (Savage Worlds, 1" = 2 yards)` or `Daggerheart ranges`.
- `One square is` a number of units, from 0.1 to 1000.
- `Diagonals`: `Every square counts once (D&D 5e)`, `Diagonals alternate 1, 2, 1 (Pathfinder 2e)` or `Straight-line distance`.
- `Use the system's measures` fills these in for your game system.

System presets:

| System | Unit | Square | Diagonals |
|---|---|---|---|
| Plain dice | squares | 1 | every square once |
| PbtA, Blades, Fate | squares | 1 | straight-line |
| D&D 5e | feet | 5 | every square once |
| Pathfinder 2e | feet | 5 | alternate 1, 2, 1 |
| Call of Cthulhu | yards | 1 | straight-line |
| Daggerheart | ranges | 5 | straight-line |
| Vampire, Shadowrun | metres | 1 | straight-line |
| Savage Worlds | inches | 1 | every square once |

Daggerheart reads as `Melee`, `Very close`, `Close`, `Far` and `Very far` with a square count.

## Campaign title and picture

The campaign tag at the top left shows your logo and title. The title and picture show at the top of everyone's screen and go into table backups.

- Press the logo button (title "Change the campaign title and picture") or the title button (title "Change the campaign and session titles"). If you have not named it yet, a host sees `Name your campaign`.
- In the `Your campaign` dialog set `Title` (up to 60 characters), `Tagline (optional)` (up to 90, for example "Session 12: Into the Mire") and a `Cover picture or logo` with `Add a cover picture or logo`, `Change the picture` or `Remove`.
- While a session runs, the dialog also has `This session`, with `Number` and `Name (shown as the title while it runs)`.

Players get a read-only view when there is something to show. Click or press Esc to close it. Pictures are shrunk to 640 px or less. Saves are named after the campaign title with the last 5 characters of its id.

## Play sessions

A session is a numbered stretch of play with a save at the start and the end, headings in notes, and an optional timer. Only the owner starts and stops sessions. Hosts can edit the running session.

1. Press the play button (title "Start a session").
2. Enter `Session number` (0 to 9999, the next number by default) and, optionally, `Session name` (up to 60 characters).
3. Press `Start the session`.

The label reads "Session N: name". While it runs, the button becomes a stop button (title "Stop Session N: name"). Press it, then press it again within 3.5 seconds to stop ("Stop?"). Toasts say "… has started." and "… has ended after X". The saves are named `Start of …` and `End of …`.

If you tick `Show how long the session has run` in the `Lobby` menu, a timer (H:MM:SS, title "Started HH:MM") shows next to the label.

## GM tools

The `GM tools` window is for hosts and is opened from the `Critter VTT menu` or the GM button on the window bar. Its tab choice is remembered. In solo play you are the GM. The `Table rules` button in its header (title "System, crits and backups") opens the rules dialog.

| Tab | Content |
|---|---|
| `Effects` | Screen effects and ambience sounds. |
| `Map` | Scene settings, scene builder, fog, GM layer, map grid. |
| `Groups` | Enemy groups. See [Map and tokens](03-map-and-tokens.md). |
| `Tools` | Content, damage setting, autosaves, random tables, extras. |
| `Camp` | See [Camp, party and shops](14-camp-party-shops.md). |
| `Players` | Who sits where. |

### Effects: screen effects

`Blur`, `Glitch`, `Rain`, `Haze` and `Fire` give the whole table a look. Each is `Off`, `Light` or `Strong`. A button `Turn all effects off` resets them, and a hint says "Everyone at the table sees these." Each person can hide them on their own screen under `Accessibility`, `Hide screen effects on my screen`, and reduced motion slows them. See [Look and accessibility](16-look-and-accessibility.md).

### Effects: ambience

Looping sound beds, made inside the browser, that you set and everyone hears: Rain, Wind, Campfire, Tavern, Battle, Cave and Forest. Each is off, half volume or full volume. They follow the dice volume. Browsers only play sound after the first tap or click on the page.

### Tools tab

- `Content and characters`: `Import content…` and `Level up the party…`. See [Compendium and items](08-compendium-and-items.md).
- `Applying damage`: the checkbox `Players apply their own damage to monsters`. See [Turn order and fights](10-turn-order-and-fights.md).
- `Autosaves`: `Rewind the table…`. See [Saves, rewind and backups](12-saves-rewind-backups.md).
- `Random tables`: `Encounter`, `Roll loot`, `Name`, `Weather` and your own tables, with `Post to the table`. In `Your own tables`, a name (up to 40 characters) and one entry per line. `[[1d6]]` rolls dice inside an entry. Press `Save the table`.
- `More`: `Encounter builder`, `Party`, `Handouts` and `Cards`.

The `Encounter` range depends on your system: D&D 5e offers "up to CR 1/2" to 20, Pathfinder 2e "around level" 1 to 12, Daggerheart `Tier 1` to `Tier 4`, others `any`. `Roll loot` uses rarity in D&D 5e, "up to level N" in Pathfinder 2e and any otherwise.

### Players tab

The owner defines who can sit at the table. Up to 40 players, each named with up to 24 characters.

1. Type a name into `New player's name` and press `Add a player`.
2. Pick the role from the role select: co-owner, player or spectator.
3. Optionally set a password: type it into `Password (optional)` and press `Set`. An existing password shows `Change` and `No password`.
4. `Free it` empties a taken seat. `Remove` needs a second click, "Remove for good?", and sends that player's sheets back to the GM.

Each row shows a status: `That's you`, `Taken · at the table`, `Taken · away` or `Free`. The hint says passwords are not real security (see [Hosting Homebase](19-hosting-homebase.md)). The player button in the top bar shows `Players (N)` to the owner, with the title "Set up the players people can pick".

If an older table has people with no player entries, they are made into players when the owner opens it. A toast says "Everyone who played here is now a player in the Players list (N)." If the whole list goes past 500000 characters, portraits are dropped with a toast, and those players use their icon.

### What the table shares

The lobby keeps small shared documents for everyone: trackers, the turn order, screen effects, fog, random tables, music, shop and purse, plus the scenes and sessions. Players see a toast when a fight starts: "The lobby owner started a fight. Roll or join the turn order." Solo play keeps the same in the browser.

## See also

- [Fog, walls and lights](04-fog-walls-lights.md)
- [Map and tokens](03-map-and-tokens.md)
- [Saves, rewind and backups](12-saves-rewind-backups.md)
- [Turn order and fights](10-turn-order-and-fights.md)
- [Camp, party and shops](14-camp-party-shops.md)
- [Look and accessibility](16-look-and-accessibility.md)
