# Troubleshooting

This page lists common problems in the form problem, cause, fix, grouped by where they show up, and ends with a table of every limit the guide mentions.

Messages are quoted as the app shows them. If your problem is not here, look for the same message in the page named in the last column or in `See also`.

## Joining and connection

| Problem | Cause | Fix |
|---|---|---|
| "Lobby codes are 6 letters and numbers, like K7QX2M." | The code has the wrong shape, usually a typo or a stray space. Codes are 4 to 8 letters and numbers, although the message says 6. | Copy the code again from your GM. |
| "No lobby uses the code X. Check it with whoever sent it." | No open table has that code. | Check the characters, then ask for the code again. |
| "The lobby X doesn't exist anymore. Create a new one or enter another code." | A lobby lasts one evening. When the owner leaves it is saved, closed and wiped. | Ask the GM for the new code. See [Joining a table](02-joining-a-table.md). |
| "Could not reach the table. Check your connection and try again." | Your device cannot reach Homebase. | Check your network, then press `Join` again. If the GM hosts their own Homebase, check that the address is reachable from your network. See [Hosting Homebase](19-hosting-homebase.md). |
| "That change did not save. Check your connection and try again." | A write to the table failed. | Check your connection and repeat the action. |
| "The table is full. Clear the board to make room." | The table hit a storage limit: 1000 shapes, 20000 documents or 64 MB for the lobby. It also appears when one network address has made 40000 changes in a day. | The GM removes drawings, pictures or Library entries. On a shared home connection, wait for the next day or use a Homebase you host. |
| Joining works, but you cannot roll, draw or move. | You are a spectator. You see "You are watching. Pick a player to roll and draw." or "Your player only watches at this table. Ask the lobby owner for the player role." | Press the player button in the top bar and claim a player, or ask the owner for the player role. |
| "You can watch this table but not change it. Ask the owner for Contributor access." | The message names "Contributor", which is not a role here. The roles are Co-owner, Player and Spectator, and you need Player. | Ask the owner to give you a player role in `GM tools`, tab `Players`. |
| "That password doesn't match." | The player you picked has a password. | Type the password the GM gave you, or pick another player. |
| "Someone is playing X right now. Take over?" | Another device already holds that player. | Press yes only if that device is yours or the other person agreed. |
| "That player is gone. Pick another." | The GM removed that player. | Pick another player from the list. |
| A connection closes and will not reopen. | One network address can hold 40 connections to a Homebase. | Close extra tabs and windows on that network. |

## Dice and rolls

| Problem | Cause | Fix |
|---|---|---|
| What you typed appears in chat instead of rolling. | Anything that does not parse as a roll is sent as a chat message, cut to 500 characters. A bad roll shows `"<expr>" isn't a roll. Open Roll guide for examples.` | Open `Roll guide` and copy a working example for your system. |
| A long expression is rejected. | A roll expression can be at most 120 characters, and the box does not warn you. | Shorten it, or save it under `My rolls`. |
| A roll is refused for its size. | A term takes 1 to 100 dice and 2 to 1000 sides, a roll takes at most 20 terms, and flat numbers go up to 9999. | Split the roll in two. |
| `dF` fails with `!` or keep. | Fate dice cannot be combined with exploding or keep. | Roll the Fate dice on their own. |
| A command starting with `/w` fails. | The name did not match anyone. You see "Start with a player's name, like /w Kira Meet me at the gate." | Start with the player's name, as shown in the seat bar. |
| `d%`, `kl`, `dhd`, `/r` and `/w` work but are missing from `Roll guide`. | The guide lists only the common forms. | See the table of forms in [Dice and rolls](05-dice-and-rolls.md). |
| The table sees "?" for your roll. | `Hidden` is on. | Press `Reveal to the table` on the log entry, or switch `Hidden` off. It exists only in the Table chat. |
| Fewer dice are shown than you rolled. | At most 30 dice are drawn for one roll. | Roll fewer dice at once if you want to see them all. |
| No dice animation. | The animation is skipped when the tab is hidden or reduced motion is on. Without 3D support a 2D fallback draws. | Bring the tab to the front or check `Look and accessibility`. See [Look and accessibility](16-look-and-accessibility.md). |
| The phone does not buzz or tilt. | Buzz on iPhone needs iOS 18 or later. Tilt needs motion permission. | Turn on `Buzz when your dice hit the table` in `Dice feel`. If you denied motion access, allow it again under Settings, Apps, Safari. |

## Board and tokens

| Problem | Cause | Fix |
|---|---|---|
| The wheel scrolls the board instead of zooming. | Plain wheel scrolls. Zoom is Ctrl or Cmd with the wheel, from 0.1 to 8. On touch you pinch. | Hold Ctrl or Cmd. |
| An arrow key does not move the token. "<name> can't go there: something is in the way." | Arrow keys move one square along a path of at most 1.6 squares. Walls and tokens stop it, and a diagonal around a corner can fail. | Drag the token, which finds its own path. |
| The distance pill shows " · can't move". | The token's conditions or sheet stop it, and the pill gives the reason. | Check the token's conditions and sheet, or ask the GM. |
| No speed on the ruler. | The ruler reads speed only from D&D 5e, Pathfinder 2e and Plain dice sheets (feet) and Savage Worlds (inches). | Read the distance from the pill. |
| "A token can't walk behind its own follower." | Follow chains cannot loop. | Pick another leader. See [Map and tokens](03-map-and-tokens.md). |
| Players cannot see a token or a drawing. | The map is under fog, the scene is dark, or `What I draw or place is hidden from players` is ticked. | In `GM tools`, tab `Map`, check fog and that tickbox. Use `See as players` to check. See [Fog, walls and lights](04-fog-walls-lights.md). |
| The `Clear the board` button is missing. | It is for the owner and co-owners. Players would get "Only the lobby owner can clear the board." | Ask the GM. |
| A token menu shows only "This token belongs to someone else." | Conditions, auras and elevation appear for the token's owner and the GM only. | Ask the GM. |
| You cannot rotate, lock or resize a token. | Tokens have a fixed size of half a square on placement (radius 6 to 200 in saved data). Rotate and lock do not exist. | None needed: placement size is fixed. |
| Pressing Shift while you ping does not move everyone's view. | The owner's Shift-ping moves everyone's view. A co-owner's shows the toast locally only. | The owner pings. A plain ping works for everyone. |
| A ping needs a long press. | A ping is a press and hold of about 0.6 seconds on empty board with the select or hand tool. Moving cancels it. | Hold still. |
| `T` does nothing on a phone. | The targeting key is off on phones and tablets. | Use `Target` in the token menu. |
| "The board is empty. Draw something first." or "The board is too large to export. Try clearing some drawings." | Export needs something to draw and has a size cap. | Add content, or clear drawings. |
| Map import fails: "Only the GM can import maps." | Only the lobby owner and co-owners can import. | Ask the GM. |
| Imported map has no darkness and only part of its walls. | The file's ambient light setting is ignored, and at most 400 pieces (doors first) come in. | Press `Scene is dark` and add the rest by hand in the scene builder. See [Fog, walls and lights](04-fog-walls-lights.md). |
| "Reveal another scene first, then undo the import." | Undo removes the scene you are looking at. | Switch scenes, then undo. |
| Undo stops. | Undo steps back up to 100 changes. A card that has left the board cannot be undone. | None needed. |

## Sheets and imports

| Problem | Cause | Fix |
|---|---|---|
| "Only the lobby owner can open that sheet." or "Only the lobby owner can add NPCs, items and classes." | NPCs are private until shared, and players cannot add to the Library. | Ask the GM to share it. |
| "Only the lobby owner keeps the Library." or "Only the lobby owner adds to the Library." | Library edits are GM only. | The GM saves it. See [Compendium and items](08-compendium-and-items.md). |
| `Equipped` changes nothing on a sheet. | Equipment adjusts defenses on D&D 5e, Pathfinder 2e and Daggerheart only. On the other eight systems the box does nothing and the app does not say so. | Update the number by hand. |
| A PDF says "<file> has no form fields to read." | Only fillable PDFs work. Flat and scanned PDFs are not read. | Use the fillable version or type the values. |
| "That PDF is password protected. Save an unlocked copy and try again." | The PDF is locked. | Save an unlocked copy. |
| "Couldn't load the PDF reader. Check your connection and try again." | The PDF reader downloads on first use. | Connect once, then try again. |
| "PDFs can be loaded into character sheets only." | PDFs fill character sheets, not NPCs, items or classes. | Use a Critter VTT `.json` file. |
| "That file is too big to be a sheet." | JSON files up to 12 MB load. | Trim the file. |
| "That file is <kind>, not <kind>." or "That sheet is for X." | The file's kind or game system does not match the open sheet. | Import into a sheet of that kind and system. |
| "D&D Beyond won't share that character. Make it public, or save its JSON and pick the file." | The link needs a public character. | Make it public in D&D Beyond, or import the saved JSON. |
| "That text isn't complete JSON. Copy all of it." | The pasted text was cut off. | Copy the whole text. |
| `From Foundry or D&D Beyond` imports nothing on your system. | The menu shows in every system but imports only D&D 5e, Pathfinder 2e and Daggerheart. D&D Beyond content imports for D&D 5e only. | Use the creator or a `.json` file. See [Compendium and items](08-compendium-and-items.md). |
| A long inventory or spell list is cut. | Sheets keep up to 120 entries per list and 4000 characters per text field. | Split the list into notes. |
| "The SRD could not be loaded. Check your connection and open the tab again." | The compendium files did not load. | Check your connection and reopen the tab. |
| `Level the NPCs too` is disabled with "NPCs: <System> doesn't level creatures". | NPC levelling exists for Pathfinder 2e and Plain dice. | Edit NPCs by hand. |
| `Level up the party` changes nothing. | Automatic party level-up covers Plain dice, D&D 5e, Pathfinder 2e and Daggerheart. | Level each sheet by hand. |
| "Only the lobby owner or whoever plays this can change that." | Conditions are changed by the GM and the sheet's player. | Ask the GM. |
| Fonts differ from your choice. | Look fonts load from the internet. `OpenDyslexic` falls back to `Lexend` if its font fails. | Connect and reload. See [Look and accessibility](16-look-and-accessibility.md). |
| A window will not pop out: "Windows can't pop out here. Move and resize it instead." | Pop-out needs a Picture-in-Picture window, one at a time. Further windows open as plain popups. | Move and resize inside the page. |
| Shops and Loot say "Name the money first." | pbta, Savage Worlds and Fate have no currency until you name one. | In the Purse, type a name and press `Save`. See [Camp, party, shops and loot](14-camp-party-shops.md). |
| "That item belongs to <System>." | Shop items must match the table's system. | Use an item of this system. |

## Saves and Rewind

| Problem | Cause | Fix |
|---|---|---|
| "Only the lobby owner and co-owners keep saves of the table." | Players in a lobby cannot save. | Ask the GM. |
| "Couldn't save the table." | The save target failed. | Check the saves folder, or save from `Save to a folder...` in the rewind dialog. |
| "Couldn't write to the saves folder X. Check that it's still there." | The chosen folder moved, was unplugged or lost permission. | Choose a folder again with `Choose a saves folder`. |
| No folder choice in your browser. | Folder saves work in the desktop app and in Chrome and Edge. Other browsers, phones and tablets keep saves in the browser's own storage. | Use the desktop app, and use `Export everything` for backups. |
| The `Save` button is missing from the top bar. | It is always hidden. | Press Ctrl+S or use `Save` in the `Critter VTT menu`. |
| The table vanished after the GM left. | Leaving closes and wipes the lobby. The `Save this table first` alert offers `Save, then leave`. | The GM rewinds the newest save into a new lobby. See [Saves, rewind and backups](12-saves-rewind-backups.md). |
| You rewound and want the old state back. | Rewind first saves the current table as `Before rewinding`. | Rewind to that save. |
| "Couldn't load the zip packer. Check your connection and try again." | Backup export, import and Word notes need the zip packer, which loads from the internet. | Connect, then retry. |
| "That .zip isn't a Critter VTT table backup, or it's damaged." | The file is not a backup, or is broken. | Use a backup made with `Export everything`. |
| "That file is too big to be a table backup." | Backups over 60 MB are refused. | Remove pictures and export again. |
| Restore replaced more than expected. | Restore replaces the whole table, including encounters, camps, fog, handouts and trackers. | Rewind to `Before rewinding` if you need the old state. |
| The `Backup` tab shows for players but does nothing. | Only the owner and co-owners can export and restore. | The GM does it. |
| `Import rules` is refused. | Rules files up to 100000 bytes are read. "That file doesn't contain Critter VTT table rules." means the file is not a rules export. | Export rules from a table and import that. Then press `Save rules`. |

## Music

| Problem | Cause | Fix |
|---|---|---|
| "Click anywhere on the page to hear it." | The browser blocks sound until you interact. | Click once on the page. |
| Silence while the status says "Playing live for everyone". | Your volume is low or muted. It starts at 70 percent and a muted button stays muted. | Raise `Your volume` and unmute. |
| "Its remote key doesn't match this lobby's." | Critter Sounds has an old code. | Press `Make a new code` and paste the new one into Critter Sounds. |
| "This lobby's music code was made on another computer. Make a new one to see it here." | The key lives on the machine that made it. | Press `Make a new code`. |
| "Open a lobby to play music for the table." | Music needs a lobby. Solo play has none. | Open a lobby. |
| "Music for the table comes from the Critter Sounds app, which connects through Homebase." | A plain browser without Homebase has no music. | Use the desktop app or a Homebase server. |
| One player hears nothing. | Music streams over WebRTC with public STUN and no TURN relay. Strict networks can block it. | Try another network. See [Music](13-music.md). |
| Music Link says "wrong key". | The remote key is wrong. With the lobby code alone it only plays. | Use the full music code. Remote commands also need the GM's page open. |
| `/music` does not open on a self-hosted server. | That server serves files exactly as named. | Open `/music.html`. |
| The camp is blank: "This device can't draw the camp (no WebGL)." or "The camp needs three.js, which hasn't loaded. Check your connection." | Camp needs WebGL and a three.js library from the internet. | Use a device with WebGL and connect once. See [Camp, party, shops and loot](14-camp-party-shops.md). |

## Desktop app

| Problem | Cause | Fix |
|---|---|---|
| Windows SmartScreen warns on the installer. | The installer is not code-signed yet. | Choose `More info`, then `Run anyway`. |
| No update prompt. | The start-up check is off, or the release has no newer version. | Run `Check for updates` or turn on "Check for updates when starting" in the settings gear. |
| Tables will not connect after changing the Homebase. | The address is wrong. | `Critter VTT menu > Homebase...`, then enter the address, for example `http://192.168.1.20:8787`. |
| Offline, the tables will not load. | The app keeps its page and libraries offline, but a table needs Homebase to reach other players. Camp window lights need an extra script cached only if loaded once online. | Connect to Homebase. See [Desktop app](17-desktop-app.md). |
| Old data does not appear at the new address. | The site moved from critter.poly-chrome.cc to live.crittervtt.com. | Open the old address once and press `Move there`. |
| Saves folder lost. | The remembered folder moved. | `Critter VTT menu > Choose a saves folder`. |

## Android and iPhone

| Problem | Cause | Fix |
|---|---|---|
| The APK will not install. | Android blocks installs from your browser or file app by default, and the app is not on Google Play. | Allow installs for that app when Android asks. |
| The Android app has no campaigns. | It is join-only. | Type the code from your GM. |
| No App Store app. | iPhone and iPad use a home-screen web app. | Open `live.crittervtt.com/?app=player` in Safari, tap `Share`, then `Add to Home Screen`. |
| Tools are missing from the screen on a phone. | Phones show the board, dice and chat. Everything else sits behind the menu button. | Open the menu button. See [Android and iPhone](18-android-and-iphone.md). |
| Setting up a table is not possible on a phone. | Setup, campaigns and saves stay on the desktop app and website. | Use a computer for GM work. |

## Homebase hosting

| Problem | Cause | Fix |
|---|---|---|
| The setup script stops or asks a question. | It signs you in to Cloudflare in a browser, and on a new account asks you to choose a workers.dev subdomain. | Allow Wrangler access and finish the choice. Run the script again, which skips finished steps. |
| Check that the Worker runs. | `/health` answers when it runs. | Open `<address>/health`. `/stats` shows hourly usage on Cloudflare. |
| Players outside your network cannot join your self-hosted server. | The server listens on your network only. | Forward the port, use Tailscale, or rent a server. |
| Player addresses look the same behind a proxy. | The server cannot see the real address. | Start with `--trust-proxy`. |
| "Too many requests; wait a moment." | The D&D Beyond import proxy limits requests per address. | Wait and retry. |
| Free-plan quota used up. | Cloudflare's free plan allows 100,000 requests, 100,000 row writes and 5 million row reads a day. | Open `/stats`, reduce traffic, or move to your own server. |
| D&D Beyond import fails for a player. | The import proxy is for the owner and co-owners. | The GM imports. |
| Test a Homebase. | The protocol test suite checks both server types. | Run `node homebase-server/examples/protocol-test.mjs http://localhost:8787`. Set `NOSTATS=1` for the self-hosted server. |

## Limits at a glance

| Area | Limit |
|---|---|
| Player name | 24 characters |
| Campaign title | 60 characters |
| Roll expression | 120 characters |
| Chat message | 500 characters |
| Dice per term | 1 to 100, with 2 to 1000 sides, 20 terms, flat numbers up to 9999 |
| 3D dice drawn | 30 per roll |
| Hidden rolls kept | last 60 per table |
| Imported saved rolls | 200000 bytes |
| Undo | 100 steps |
| Shapes on a table | 1000 |
| Pen stroke | 8000 points |
| Token radius | 6 to 200 |
| Text size | 2 to 400 |
| Fog rectangles per scene | 300 |
| Map import | 400 walls, doors, windows and lights |
| Board zoom | 0.1 to 8 |
| Sheet lists | 120 entries, 4000 characters per text, 5 nesting levels |
| Sheet JSON file | 12 MB |
| Backup file | 60 MB |
| Rules file | 100000 bytes |
| Camps | 24 per table, 80 pieces and 16 free lights per set, 10 characters on stage |
| Camp pictures | 1.5 MB each, 12 MB per table, files up to 25 MB |
| Shops | 12 shops, 80 items each, loot list 60 items |
| Decks | 200 cards per design, 12 designs on a table, 8 MB per design, 24 MB library, 16 MB per table, `.critterdeck` file 30 MB |
| Homebase document | 900 KB |
| Homebase lobby | 64 MB and 20000 documents |
| Homebase connections | 40 per network address, 40000 writes per address per day |
| Homebase message rate | 60 messages per second per connection (burst 400), 30 writes per second (burst 600) |
| Autosaves | 12 newest, one per day for a week, 20 newest named |
| Server autosave | at most every 10 minutes while the table changes |

## See also

- [Joining a table](02-joining-a-table.md)
- [Dice and rolls](05-dice-and-rolls.md)
- [Saves, rewind and backups](12-saves-rewind-backups.md)
- [Music](13-music.md)
- [Desktop app](17-desktop-app.md)
- [Android and iPhone](18-android-and-iphone.md)
- [Hosting Homebase](19-hosting-homebase.md)
