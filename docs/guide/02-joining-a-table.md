# Joining a table

This page covers joining a lobby with a code, picking a player, the roles at a table, and leaving.

## Join with a code

Your GM gives you a lobby code. It has 4 to 8 letters and numbers. A new lobby gets 6, like `K7QX2M`, and never uses 0, O, 1 or I.

1. On the `Find your table` card, type the code into `Join a table` (the box takes up to 8 characters).
2. Press `Join`.

If the page address already contains the code, the box is filled in for you, so an invite link takes you straight there. In the Android player app the card says "Type the code your GM sent you. Next time, Critter VTT takes you back to the same table by itself." and has no campaign list.

If the join fails, you get one of these messages:

| Message | Meaning |
|---|---|
| "Lobby codes are 6 letters and numbers, like K7QX2M." | The code is not a valid shape. The message says 6, but the box accepts 4 to 8 letters and numbers. |
| "No lobby uses the code X. Check it with whoever sent it." | Wrong code. |
| "Could not reach the table…" | No connection to the server. |
| "The lobby X doesn't exist anymore. Create a new one or enter another code." | The GM closed it. |

A lobby lasts one evening: when the owner leaves it is closed and wiped, after saving. Ask for the new code if the GM starts a new campaign.

## Who are you playing?

After you join, about 2.5 seconds later the dialog `Who are you playing?` opens. Your GM sets up the list of players, and you claim one of them.

- Press the button for a free player to claim it.
- A padlock means the player has a password. Type it when asked. If it is wrong you see "That password doesn't match."
- If someone else is already playing that character, you are asked "Someone is playing X right now. Take over?"
- `Just watch` (or `Close`) lets you sit as a spectator. `Stop playing and watch` gives up your seat.
- If the player you picked was removed, you see "That player is gone. Pick another."

Status labels in the list are `You`, `At the table now`, `Co-owner` and `Watches`. If someone takes your seat, a toast says "Someone else took X."

The last free player without a password that you used is claimed again automatically when you return. You can reopen the picker any time from the player button in the top bar (it shows your player name, or `Watching: pick a player`), or from the `Critter VTT menu` and `Lobby` with `Switch player` or `Pick a player`.

Passwords are optional and stop casual mix-ups only. They are not real security. See [Hosting Homebase](19-hosting-homebase.md) for how the table is protected.

![Who are you playing? Bram has a password, Pip and Liss are free](img/02-who-are-you-playing.webp)

### Per-person data

Per-person data at a table belongs to the player you claim, not to a seat chip. When a GM removes a player, that player's sheets go back to the GM.

## Roles

| Role | What you can do |
|---|---|
| Owner (GM) | Everything. The person who started the lobby. |
| Co-owner | Every GM tool: scenes, fog, rules, saves, clearing the board. |
| Player | Move your own tokens, draw, roll, open and edit your own sheets and cards. |
| Spectator | Watch. You cannot touch the board or roll. |

The owner sets roles in `GM tools`, tab `Players`. When a role changes, a toast says that person "can now use every GM tool", "can now only watch" or "is a player again".

Messages you may see as a spectator or player:

- "Your player only watches at this table. Ask the lobby owner for the player role."
- "You are watching. Pick a player to roll and draw."
- "You can watch this table but not change it. Ask the owner for Contributor access." (the message names a "Contributor" role that does not exist; the role you need is Player, which the lobby owner or a co-owner gives you)
- "The table is full. Clear the board to make room."
- "That change did not save. Check your connection and try again."

On the board, players can change their own drawings, own tokens and own cards. Walls, lights and notes belong to the GM and co-owners.

## At the table

### Seats

The seat bar shows a chip for everyone present, with a badge (`owner`, `co-owner` or `watching`). Your own chip carries a `you` tag. Click another person's chip to start a whisper with them. If nobody is there, the bar says "Nobody has sat down yet." See [Chat, notes and handouts](09-chat-notes-handouts.md) for whispers.

### Cursors and pings

You see other people's cursors with a name tag. A cursor goes idle after 60 seconds. Cursors are only sent while someone else is at the table, which keeps the free server light.

Press and hold the left button on the empty board for about 0.6 seconds to ping a spot. Everyone sees a pulse in your colour for 1.8 seconds. On a phone, hold a finger on empty board. The owner can hold Shift while pressing to bring everyone's view to that spot. Moving the pointer before the time is up cancels the ping. Only the lobby owner's Shift-ping moves other views: a co-owner's Shift-ping shows a toast locally but does not move anyone. The Help text says "Hold the mouse still" for this; the real rule is the 0.6 second press.

### Connection

The status pill in the top bar tells you the state: `Connecting`, `Live` (with `· N here` for the people present), `Solo` or `No lobby`. The board syncs the latest 1000 shapes.

If the live board is lost, a toast says "Lost the live board. Reload to reconnect."

### Lobby popup

Click the door button in the top bar to open the `Lobby` popup. It shows the code and has `Copy code` ("Lobby code copied. Send it to your party."), the player picker and `Switch`. If copying fails, click the code to show it.

The `Critter VTT menu` has a `Lobby` entry too. It shows the code blurred until you click it, and offers:

- `Copy` (copies the code without showing it);
- `Share`, where the browser can share: sends the code and a link through WhatsApp, Signal, Messages and similar;
- `Set up the players (N)` (owner) or `Switch player` / `Pick a player` (others);
- the checkbox `Show how long the session has run`;
- `Leave lobby`.

## Leave a table

Players and co-owners press `Switch` (or `Leave lobby`) and are out, with no save prompt.

The owner gets the alert `Save this table first`, because leaving closes and wipes the lobby. It offers `Save, then leave`, `Download a backup (.zip)`, `Leave without saving` and `Stay here`. In the desktop app, closing the window asks `Save the table before closing?` with `Save and close`, `Close without saving` and `Cancel`. The saves made this way are named `Left the table` and `Closed Critter VTT`. When you start the app again, `Putting last time's table away…` appears while a leftover lobby is closed. See [Saves, rewind and backups](12-saves-rewind-backups.md).

## On phones and tablets

The Android app is for joining only. It remembers the last table and brings you back by itself. On phones the screen stays awake while you are in a lobby, and the app can tell you when it is your turn (`Your turn` in `Settings`). See [Android and iPhone](18-android-and-iphone.md).

## See also

- [Getting started](01-getting-started.md)
- [Map and tokens](03-map-and-tokens.md)
- [Scenes and campaigns](11-scenes-and-campaigns.md)
- [Chat, notes and handouts](09-chat-notes-handouts.md)
- [Android and iPhone](18-android-and-iphone.md)
- [Troubleshooting](21-troubleshooting.md)
