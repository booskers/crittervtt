# Getting started

This page takes you from the first screen to a running table: take a seat, find or start a campaign, and learn where the main controls live.

## Take a seat

The first time you open Critter VTT, a card called `Take a seat` asks who you are. Everyone does this, GM or player.

1. Type your name in `Your name` (up to 24 characters). It appears next to your rolls, your cursor and your token.
2. Pick a token from the grid of 24 icons, or use `Upload your own picture`.
3. Pick `Your colour`. It colours your dice, cursor and token. Use a swatch or `Any colour`.
4. Press `Next`.

If you leave the name empty, the card says "Type a name so the table knows who rolled."

When you upload a picture, the `Place your picture` dialog opens. Drag to move it, use the zoom slider, the `-` and `+` buttons, the mouse wheel or a pinch to resize it, and use the arrow keys for fine steps (Shift makes them bigger). `Fit` resets the crop, `Use this` keeps it. Pictures must be image files up to 20 MB. Seat pictures are saved as small 160 px images.

![The Take a seat card: your name, a token and your colour](img/01-take-a-seat.webp)

### Interface colour

The seat card has a checkbox `Also use it for Critter VTT's interface: buttons, the logo, what's selected`. When you tick it, a row `Interface colour` (shown "only on your screen") offers 10 swatches, including `Critter orange`, and a custom picker. Nobody else sees this choice. You can change it later under `Look` (see [Look and accessibility](16-look-and-accessibility.md)).

### Change your seat later

Click your own chip in the seat bar (title "Change your name or token") to reopen the card. It is then called `Your seat`, the `Next` button reads `Save`, and `Cancel` appears.

## Welcome and walkthrough

On the very first start, `Welcome to Critter VTT` asks "How will you mostly play?" with three buttons: `I run games`, `I play` and `Skip for now`.

If you choose `I run games`, a second step asks `Where should your saves go?` You can pick `Documents › CritterVTT › Saves`, `Choose a folder…` or `Keep them in this browser`. Where the browser cannot save to a folder, only `Keep them in this browser` is offered. See [Saves, rewind and backups](12-saves-rewind-backups.md) for what that choice means.

Then `A quick walkthrough?` offers `Show me around`, `The GM tour instead` and `Not now`. There are two tours: one for players (about 3 minutes) and one for GMs (about 6 minutes). They have hands-on `Try it` steps that move on by themselves when you do the thing. Controls: `Back`, `Next`, `Skip this one`, `Finish` and `End the tour`. Esc ends the tour and the arrow keys turn pages. On phones and tablets the tour uses touch wording.

You can start either tour again from the `Critter VTT menu`, under `Walkthrough`, or from `Help` with `Walkthrough for players` and `Walkthrough for GMs`.

If you open Critter VTT at its old address, a bar says "Critter VTT has moved to live.crittervtt.com." with `Move there` and `Later`.

## Find your table

After the seat card, the `Find your table` card asks you to carry on with a campaign, start a new one, or join a table with the code your GM sent you. It has these parts:

- `Your campaigns` (or `Start your first campaign` when you have none). Your five most recently played campaigns, each opened from its newest save.
- `A new campaign`. Start a table of your own.
- `Join a table`. Type the code and press `Join`. See [Joining a table](02-joining-a-table.md).

If you are only a player, you do not need a campaign. The card says so: "Players: you don't need a campaign. Type the code your GM sent you below." You can reach this card again with `Switch` in the lobby popup.

![The Find your table card with a campaign, the New campaign tile and the Join a table box](img/01-find-your-table.webp)

### Your campaigns

Each card shows a picture (the campaign picture, logo, thumbnail or the system emblem), the title ("Untitled campaign" or "Table" and the code) and a line with system, session and date. Click a card, or press Enter or Space on it, to open it.

Opening a campaign loads its newest save into a fresh lobby with a new code. If you still had an older lobby of yours open, it is dropped. If you currently own a lobby, it is closed first with the reason "Switched campaigns". In solo play the save is restored in place. If the save cannot be read, you see "That save couldn't be opened. Right-click the campaign for its other saves."

The small cog on a card (title "Other saves and the picture"), a right-click, or the ContextMenu key or Shift+F10 opens a menu with:

- up to 14 saves for that campaign, labelled `Latest`, by name, or `Saved` with a date;
- `Choose a picture for this campaign…`, which only changes the picture shown on this card (the campaign's own logo is set at the table);
- `Remove that picture`.

If you have more than five campaigns, a hint says "N older campaign(s): in the Critter VTT menu, Rewind shows every save." If your browser needs permission to read your saves folder, a hint says so and a button `Open the saves folder` asks for it.

### Start a new campaign

Only people who run the game need this.

1. Click the `New campaign` tile ("Pick a game system, a title and your players").
2. Pick a game system from the 11 emblem chips. The choice is remembered, and its hint is shown. See [Game systems](07-game-systems.md).
3. Optionally type a `Campaign title` (up to 60 characters, for example "The Sunken Crown"), and pick a campaign picture.
4. Optionally list your players, one name per line. People who join pick one of these names; everyone else watches. You can add passwords and more later in `GM tools`, tab `Players`.
5. Press `Start the campaign`.

You become the owner of the new lobby. A toast gives the code and says to send it to your players. The code is new each time you start a campaign, and the door button at the top shows it again.

You can also press `Or start from a backup (.zip)` to create a lobby from a table backup file (`.zip`, or an old `.json`). See [Saves, rewind and backups](12-saves-rewind-backups.md).

## Solo play

If you have not joined a lobby, the status pill at the top says `Solo` and you are the GM and every player. Everything on the board works, but nothing is shared. Your table is kept in this browser.

A few seconds after a solo start, `Carry on where you left off?` offers the newest save from another table with `Carry on` and `Not now`.

## The screen

- The top bar holds the brand button (opens the `Critter VTT menu`), the campaign tag, the lobby code button, the player picker, the status pill and the gear (`Settings`).
- The status pill reads `Connecting`, `Solo`, `No lobby`, `Live` or `Live · N here`, and `Saved`. If the live board is lost, a toast says "Lost the live board. Reload to reconnect."
- The seat bar shows everyone at the table. See [Joining a table](02-joining-a-table.md).
- The tool rail on the left holds the board tools. See [Map and tokens](03-map-and-tokens.md).
- The window bar (the chat dock, called `Windows`) holds buttons for sheets, notes, the library, camp, party, music and the GM tools. On phones this bar is replaced by a burger menu.
- The dice and chat panel holds the roller and the log. See [Dice and rolls](05-dice-and-rolls.md).

![The table screen: 1 tool rail, 2 board, 3 window bar, 4 dice panel and chat](img/01-table-screen.webp)

### The Critter VTT menu

Click the logo, or press Esc when nothing else is open, to open the `Critter VTT menu`. Esc opens and closes it. What you see depends on your role.

| Item | Who | What it does |
|---|---|---|
| `Camp`, `Party` | host or at camp; anyone in a lobby | See [Camp, party and shops](14-camp-party-shops.md). |
| `Save` (Ctrl+S) | GM, or anyone at a solo table | Saves the table. |
| `Open the saves folder` / `Choose a saves folder` | host | Where folders work. |
| `Rewind the table` | host | Go back to an earlier save. |
| `Export everything` | host | The whole table as one `.zip`. |
| `Restore from a file` | host | Opens `Table rules`, tab `Backup`. |
| `Lobby` | anyone in a lobby | Code, players, settings. |
| `Leave lobby` | anyone in a lobby | Leaves the table. |
| `Walkthrough` | everyone | The tours. |
| `Your name and token` | everyone | Your seat. |
| `Look`, `Accessibility` | everyone | See [Look and accessibility](16-look-and-accessibility.md). |
| `Help` | everyone | A key and gesture table. |
| `Check for updates` | desktop and Android app | See [Desktop app](17-desktop-app.md). |
| `Roll guide` | everyone | Roll examples per system. |
| `GM tools` | host | The GM window. |
| `Full screen` / `Leave full screen` | everyone | Toggles full screen. |
| `Homebase` | desktop app only | Change the backend server. See [Hosting Homebase](19-hosting-homebase.md). |
| `Credits` | everyone | Credits and licences. |

The menu shows the version number and an `Alpha` badge. The footer has `Back to the table` or `Close`.

### Settings (gear)

The gear opens `Settings`. It holds:

- `Dice sound`: a mute button and a volume slider from 0 to 100 (default 60). Releasing the slider plays a rattle.
- the music section (see [Music](13-music.md));
- `Dice feel` on touch devices: `Buzz when your dice hit the table`, and where the phone supports it, `Tilt the phone to steer the dice, toss it to make them jump`. Only your own rolls buzz. On iPhone the app asks for motion permission the first time you tap the dice panel. See [Android and iPhone](18-android-and-iphone.md);
- `Your turn`: `Tell me when it's my turn while Critter VTT is in the background`;
- `You`: `Your seat`, `Look` and `Accessibility`;
- `Updates` in the desktop and Android apps.

Dice sound and Look settings are stored on your device only.

### Floating windows

Tool windows (GM tools, sheets, notes and so on) are floating panels. Drag the title bar to move one and drag the corner grip to resize it. Double-click the title bar to put it back where it started. A window cannot become smaller than its content, and clicking a window brings it to the front. Position and size are remembered per window on your computer.

Each window header has a pop-out button, `Pop out into its own window`. It uses a Picture-in-Picture window where the browser has one, otherwise a popup. Where this is not possible, a toast says "Windows can't pop out here. Move and resize it instead." Click the button again (`Put it back into the table`) to dock it.

On phones, windows fill the page and cannot be dragged or resized. Narrow window headers (300 px or less) fold their buttons into one menu button (title "This window's buttons").

### Help and keys

`Help` in the menu lists the main keys and gestures. The ones you need first:

- Esc: open or close the menu, or clear the selection.
- Ctrl+S: save the table (GM, or anyone at a solo table).
- Ctrl+Z: undo.
- Space+drag or right-button drag: pan the board.
- Ctrl+wheel: zoom.

The full list is on [Keyboard shortcuts](20-keyboard-shortcuts.md).

## See also

- [Joining a table](02-joining-a-table.md)
- [Map and tokens](03-map-and-tokens.md)
- [Scenes and campaigns](11-scenes-and-campaigns.md)
- [Saves, rewind and backups](12-saves-rewind-backups.md)
- [Look and accessibility](16-look-and-accessibility.md)
- [Keyboard shortcuts](20-keyboard-shortcuts.md)
