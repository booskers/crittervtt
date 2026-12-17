# Saves, rewind and backups

This page explains how Critter VTT keeps your table safe: autosaves, saving by hand, rewinding to an earlier state, and full backups you can keep or move to another computer.

Saving and rewinding are for the owner and co-owners. Players do not need them: their sheets and notes live in the lobby.

## Where saves go

- Table saves go to one of two places on your device: a folder you choose, or the browser's own storage.
- In a lobby, the Homebase server also keeps its own autosaves. See [Hosting Homebase](19-hosting-homebase.md).

The folder option works in the desktop app, and in Chrome and Edge where the browser can read a folder (not inside a frame). On the first start as GM, `Where should your saves go?` offers `Documents › CritterVTT › Saves`, `Choose a folder…` or `Keep them in this browser`. Phones and tablets use browser storage.

In a folder, saves are laid out as `<folder>/<campaign or lobby>/` with `index.json`, `latest.json`, a `saves` folder with one file per save, and a `pictures` folder. Pictures are stored once even when many saves use them.

To change the place later, use `Open the saves folder` or `Choose a saves folder` in the `Critter VTT menu`, or `Save to a folder…` in the rewind dialog. If a folder stops working, a toast says "Couldn't write to the saves folder X. Check that it's still there."

## Autosaves

You do not need to do anything. Critter VTT saves while the table changes:

- `Latest` is rewritten a few seconds after changes (after about 3 seconds of quiet, and at most every 20 seconds while you keep working).
- A dated autosave is added every 10 minutes while the table changes.
- Named saves are made when you save by hand, and when a session starts or ends (`Start of …`, `End of …`) or when you leave (`Left the table`, `Closed Critter VTT`).

Old saves are pruned to keep the list short:

- the 12 newest dated autosaves,
- the newest of each day for a week,
- the 20 newest named saves.

The Homebase keeps its own copy in a lobby, at most every 10 minutes while the table changes, plus at session start and end, with the same pruning idea.

## Save by hand

Press Ctrl+S, or use `Save` in the `Critter VTT menu` (its hint shows where it saves). A toast says "Saved to <place>." and, in a lobby, adds " The Homebase keeps one too." Anyone at a solo table, and the lobby owner and co-owners in a lobby, can save. Other messages are "Couldn't save the table." and, for players, "Only the lobby owner and co-owners keep saves of the table." The Help text says "lobby owner" only; co-owners can save too.

## Rewind the table

Rewind takes the whole table back to an earlier save. Before it does, it saves the current table as `Before rewinding`, so you can undo the rewind by rewinding to that save.

1. Open `Rewind the table` from the `Critter VTT menu` (hint "Go back to an earlier save"), or from `GM tools`, tab `Tools`, under `Autosaves`.
2. Pick a source: `In your saves folder`, `In this browser`, or `On the Homebase` (only in a lobby).
3. Find a save. Each row shows its name (`Latest`, a name, or `Autosave`), the date and the size.
4. Press `Rewind to this`. The button asks again with `Sure? Click again`.

The dialog also has `Save now` and `Folder: X` or `Save to a folder…`.

<!-- screenshot: the Rewind the table dialog with source tabs and a list of saves -->

### Carry on where you left off

In solo play, about 3 seconds after start, `Carry on where you left off?` offers the newest save from another table. Press `Carry on` to load it or `Not now` to skip.

## Leaving and closing

When the owner presses `Switch`, the alert `Save this table first` offers `Save, then leave`, `Download a backup (.zip)`, `Leave without saving` and `Stay here`. Leaving closes and wipes the lobby. In the desktop app, closing the window asks `Save the table before closing?` with `Save and close`, `Close without saving` and `Cancel`.

## Full backups

A backup is one `.zip` file with the table rules, background picture, drawings, every sheet, trackers, the turn order, players and the roll log. You can keep it, send it, or start a new lobby from it.

Open `Table rules` (from `GM tools`) and go to the `Backup` tab, or use the `Critter VTT menu`.

### Export everything

Press `Export everything`. The file is named `critter-table-<lobby>-<date>.zip` and contains:

- `table.json`, the table data,
- `images/`, `sheets/`,
- `roll-log.txt`,
- `README.txt`,
- `board.png`, a picture of the board.

Only the owner and co-owners can export. The zip packer is loaded from the internet, so offline you may see "Couldn't load the zip packer. Check your connection and try again."

### Restore from a file

1. Press `Restore from a file` and pick a backup.
2. Read the confirmation. It lists drawings, sheets, players and trackers, then says "This replaces what this table has now." That means everything: board shapes that are not in the backup are removed, and encounters, camps and fog (if the backup has fog) are replaced, though the message does not name them.
3. Press `Restore`. A toast says "Table restored."

If the file is not a backup, you see "That .zip isn't a Critter VTT table backup, or it's damaged." The game system comes from the backup.

### Start a new lobby from a backup

On the `Find your table` card, press `Or start from a backup (.zip)` (it also takes an old `.json`). Errors: "That file isn't a Critter VTT table backup. Use Export everything to make one. The message points to the table rules, and the same button is in the `Critter VTT menu`." and "That file is too big to be a table backup." (over 60 MB).

### Rules files

`Table rules` also has `Export rules` and `Import rules` in its footer. The file is `critter-rules.json` (with the lobby code appended). Import accepts files up to 100000 bytes, and shows "Rules imported. Press Save rules to use them at this table." The other tabs of the dialog are covered in [Dice and rolls](05-dice-and-rolls.md) and [Game systems](07-game-systems.md).

## Limits to know

- Exporting and restoring need an internet connection for the zip packer.
- Players can see the `Backup` tab in the rules dialog but cannot use the export, and the rules are read-only for them: "Only the lobby owner can change these. They apply to every roll in this lobby."
- The `Save` button on the top bar is always hidden. Use Ctrl+S or the menu.

## See also

- [Getting started](01-getting-started.md)
- [Joining a table](02-joining-a-table.md)
- [Scenes and campaigns](11-scenes-and-campaigns.md)
- [Desktop app](17-desktop-app.md)
- [Hosting Homebase](19-hosting-homebase.md)
- [Troubleshooting](21-troubleshooting.md)
