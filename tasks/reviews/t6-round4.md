OK to merge: all eight round-3 findings are fixed, and rejecting on close breaks nothing. What is left is low.

# Round-4 review: paced writer + client reject-on-close (8431242..8646f65) and T6 round-3 fixes (504dc2e..383daa9), 2026-12-09
Line numbers: `git show 383daa9:crittervtt/crittervtt.html`, `git show 8646f65:crittervtt-desktop/app/shim/homebase-client.js`. Read-only, nothing run.

## Round-3 findings
1. Fixed. homebase-client.js:94/:102/:123: each request records the socket it went out on (`on`), and `onclose` rejects exactly those. Requests made while offline get the new socket when the outq is flushed. `writePaced` (:15122) also races each row against a 15 s timer, counts the timeouts in `errs`, lets the shape go in `.finally`, and resolves only after every row has its answer.
2. Fixed. `encErrs` is called on the drop, its undo, Reveal, Reveal's undo and "Remove N".
3. Fixed. `sc !== (S.live || 'main')`.
4. Fixed. A group rolls only when all of its tokens are `!gm`, and a single rolls only when its token is `!gm`. The rest are counted in a toast.
5. Fixed, by returning instead of writing (see finding 2 below).
6. Fixed. The fallback needs the sheet to belong to a grouped token.
7. Fixed. A `grp_` turn entry goes when its group is off the board and its `entId` is one of the deleted sheets.
8. Fixed. The drop's shape op skips rows that another job (Reveal) now holds.

## Rejecting on close: what was checked
- hello / sub / join / presence / leave are `sendRaw` without an `rid`, so the outq flush leaves them alone and nothing changes for them.
- Writes: `flushWrites` passes the rejection to each `write()` promise. Every fire-and-forget `db.doc().set/update/delete` in crittervtt.html has a `.catch`. The awaited ones run inside try/catch or in functions that already had to handle a refused write. No new unhandled rejections.
- `get`: reads inside a lobby are served locally (`s.loaded` stays true across a drop). Requests only go out for unloaded scopes, and every caller (loadPresets, reclaimLobby, the scene stash, syncBackground) is in a try.
- Autosaves (`ask`): when the socket drops, these now fail at once with the connection message. Before, they waited 9 s and then said "no autosaves yet". This is better.
- `room.emit`: in Critter, all four call sites `.catch(() => {})`. In Critter Sounds (`music/src/app.js`), :736 has a `.catch` and :754 is inside try/catch. The music signaling therefore just resends on the next offer or ack round. notes-bridge writes are in try or have a `.catch`. Critter Notes' `link.js` `emit` is its own relay API, not this one.
- Reconnect: rejected requests are not resent, so nothing is duplicated. Writes that were still queued in the outq go out after hello/sub, as before. The `Promise.race` timers in `within`/`ask` attach handlers to both sides, so they leave no unhandled rejections.
- Critter Sounds and Critter Notes copy this client at build time, so they pick up the change on their next build. No API change.

## Findings
1. LOW (pre-existing, not from this diff), homebase-client.js:248 `ask` + :91 outq: when a `savenow` / `restore` / `drop` request is made while offline, the user is told it failed after 9 s. The request stays in the outq and is still sent on reconnect, so a restore can run minutes after the GM saw it fail. Fix: in `ask`, remove the message from `outq` and its entry from `waits` when the timer fires.
2. LOW, crittervtt.html:15166–15167 `undoMapImport`: when the GM switches lobby while the picture is uploading, the undo returns before it deletes `scenes/<id>` and `scenebg/<id>_*`. Those rows stay as invisible orphans in the old lobby and use storage, but cause no visible harm. Fix: capture `lobbyPath()` before the `await` and send the deletes to that path, or accept the orphans.
3. LOW, crittervtt.html:17310 `encErrs` (and the map import toast): a row lost with the socket or timed out "didn't save", but it may have landed. The client comment itself says "may or may not have landed". The board corrects itself on the next snapshot. Fix: change the wording to "may not have saved".
4. LOW, crittervtt.html:17309 `encIsCopy`: on old tables, numbered encounter singles (tokens without a group) are no longer recognised as copies and show in the main Library list again. "Remove N" never covered them anyway, so this is cosmetic. Fix: accept, or also match ungrouped tokens whose `ent` is the sheet.
5. LOW, crittervtt.html:15122 `writePaced`: after 15 s the hold is released while the write may still be in flight on a slow but open socket. A snapshot in that gap shows the older row until the `chg` arrives, so the token flickers back for a moment. Fix: accept, or use a longer timeout (30 s).
