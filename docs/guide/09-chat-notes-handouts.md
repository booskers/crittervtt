# Chat, notes and handouts

This page covers the table chat, private whispers, your notes (with Word import and export), and the handouts a GM shows to players.

## The chat

Chat and rolls share one log. Type a message in the roll box and press Enter, and it lands in the log as a message. A typed roll such as `2d6+3` lands as a roll card. The log keeps up to 200 entries. Spectators read it but cannot write.

![The log with roll cards, a reply and reactions](img/09-chat-log.webp)

- Messages are clamped to 500 characters.
- You can drag a roll or message from the log onto a note or session tile in your notes.
- Rolling in secret (`Hidden`) and the next-roll-only buttons belong to the roll box. They are described in [Dice and rolls](05-dice-and-rolls.md).

### Entry menu

Right-click an entry, or long-press it for 550 ms on a touch screen. Use the arrow keys to move through the menu and Esc to close it.

- A row of quick emoji.
- `Reply`.
- `Copy the text` and `Copy the result`.
- `Add to my notes` (not for spectators).
- `Delete`, which asks you to click again. The author can delete an entry. In the Table chat the lobby owner and co-owners can delete any entry.

### Replies

Press the arrow button (title `Reply`) on an entry, or choose `Reply` in the entry menu. A chip `Replying to <name>` appears above the roll box. Its cancel button has the title `Don't reply`. The reply shows a quote button (title `Show the message this answers`). If the original is gone, the toast reads "That message is no longer in the chat."

### Reactions

Press `React` (aria-label `Add a reaction`) on an entry, or use the emoji row in the entry menu. The quick set is 👍 ❤️ 😂 😮 🎲 🔥 💀 🎉, and the full set holds 24 emoji. You can leave up to 12 reactions on one message.

### Whispers

A whisper is a private chat between two people. It never appears in the Table chat and needs a lobby ("Whispers work once you are in a lobby."). Each thread keeps up to 200 messages.

1. Open the `Whisper` button (title `Start or reopen a private chat`) in the chat modes bar, then pick a name under `Whisper to`.
2. Or click a seat chip, or type `/w <name> <text>` (`/whisper` works too).
3. A tab for the whisper opens next to `Table`. The note line reads "Whispering with <name>. Only the two of you see this chat."

The other person sees a notice "<who> whispers to you" for 8 seconds. Close a whisper with the X on its tab, or right-click the tab and choose `Close this whisper`. Choosing `Whisper` and the person again reopens it. If nobody else is at the table, the list says "Nobody else is at this table yet."

Whispers are not encrypted. Anyone with access to the lobby data could read them, so do not treat them as secret storage.

### Hidden rolls in the log

A hidden roll shows as "Hidden roll" with question marks to everyone else. Its owner sees `Reveal to the table`, then "Revealed". See [Dice and rolls](05-dice-and-rolls.md) for how to turn `Hidden` on.

### Sliding the chat away

On desktop the chat panel slides away with the tab labeled `Slide the chat away` / `Show the chat`. While it is away, new messages pop up at the bottom right as toasts. At most four show at once, and each stays for 3 seconds plus 45 ms per character, up to 10 seconds. System notes do not pop up. Change this under `Critter VTT menu > Accessibility > Chat pop-ups` (see [Look and accessibility](16-look-and-accessibility.md)).

On phones the chat is part of the bottom dice sheet and there is no slide-away.

### Notes from Critter Sounds

Events from the music app appear in the log with icons: a session, a music change, a pad, a web link and a stop. A setting (`tt.soundNotes`) turns them off. See [Music](13-music.md).

## Notes

`Notes` on the window bar opens your notebook. It is a floating window on desktop and a full-screen page on phones. Spectators have no notes.

![The Notes window with one tile per session](img/09-notes-sessions.webp)

The GM sees two tabs, `My notes` and `Handouts`. Players see only their own notes.

### Sessions and notes

- Your notes are grouped in sessions, shown as tiles, newest first. The live session is marked `Now`.
- Open a tile to read and write its notes. The `Sessions` button (title `All sessions, as tiles`) takes you back.
- Right-click a tile for `Open`. The GM also gets `Rename the session`.
- A session is a column of notes. Each note is one paragraph block. Press Enter to start a new one (lists continue, and an empty list item ends the list). Backspace at the start merges with the previous note. Arrow Up and Down at the edges move to the neighbour note, and Esc finishes.
- A note holds up to 8000 characters. A title holds up to 80.
- Markdown works: `#`, `##`, `###` headings, bold, italic, strikethrough, code, https links, lists, quotes and rules.
- Search with `Search your notes`. The `Aa` switch (title `Match upper and lower case`) makes it case sensitive. Esc clears the search.
- Add a picture with the photo button (title `Add pictures to your notes (or paste or drop them in)`). The plus menu (title `Add a picture or a doodle`) offers `A picture` and `A doodle`.
- Draw a doodle with the doodle button (title `Draw a doodle (drawings dragged from the board land here too)`).
- Drag a note into the chat to share it. Drag chat entries onto a tile to file them.

In a lobby your notes are stored with the table, under your own account. Alone, they stay in your browser. If the browser is full, a toast says "Your notes are too big to keep in this browser. Remove a picture or two."

### Word documents

The scroll-quill button (title `Word documents: export and import`) opens a menu with `Export to Word`, `Import a document` and `How to format a document`. This needs an internet connection, because the zip library loads from a CDN.

#### Export to Word

`Export to Word` writes every session as a Heading 1 with your notes under it. The file is named `<campaign>-notes-YYYY-MM-DD.docx`, and it is saved through the desktop save dialog or as a download. A toast confirms "Saved <file>".

- Each session gets a small credit line with its date. Notes from the GM carry "from the GM"; others carry the author.
- A note title becomes Heading 3 and a kind head becomes Heading 2.
- Roll entries read "X rolled label: total (expr)".
- Markdown headings, bullets, numbered lists, quotes, `---` rules (as a centred "* * *"), bold, italic, strikethrough, code and links carry over.
- Note pictures are embedded when they are JPEG or PNG, at up to 576 px wide. Other picture types are left out without a message.

If you have nothing yet, the toast reads "Your notes are empty: nothing to export yet." If the zip library cannot load, you see "Couldn't load the zip packer. Check your connection."

#### Import a document

`Import a document` accepts `.docx`, `.md`, `.markdown` and `.txt`. A preview dialog titled `Import into your notes` shows what goes where before anything is added.

1. Pick a file. The hint reads "From <file>: N notes in N parts. Choose where each part goes."
2. For each part, choose `Outside the sessions`/`My notes` or one of your sessions. Parts are matched to a session by its label, by its name inside the title, or by a number ("Session 3", "3", "Sitzung 3"). The row says "matched to a session" or "heading kept".
3. Press `Add N notes`. A toast confirms "N notes added from <file>." and your notes open in book view.

What converts from Word:

| Word | Becomes |
|---|---|
| Heading 1 | a session |
| Heading 2 and 3 | headings (style name or outline level, so any language works) |
| each paragraph | one note |
| lists | one note, nested by 2 spaces per level |
| bold, italic, strike, http(s) links | kept |
| colours, fonts, sizes | dropped |
| title, subtitle and credit styles | skipped |
| quote styles | `> ` quotes |
| tables | one line per row, cells joined by a vertical bar |
| a paragraph of only `---`, `***` or `___` | a divider |
| pictures (png, jpg, gif, bmp, webp) | shrunk and added as picture notes |

Headers, footers, comments and tracked deletions are left out. Tracked insertions are kept. In Markdown and text files, `#` starts a session, `##` and `###` are headings, and a blank line separates notes. Notes are clamped to 8000 characters and heads to 80.

If a file cannot be read, you see "That file couldn't be read. Is it a Word document (.docx), Markdown or text?"

#### How should the document look?

The button `How should the document look?` (also `How to format a document`) opens "Bringing notes in from a document". `Download the template` saves `critter-notes-template.docx` with "Session 1: The Sunken Crown" and "Session 2". For Google Docs, use File > Download > Microsoft Word (.docx) first.

## Handouts

Handouts are notes the GM prepares ahead and shows to everyone or to chosen players. A shown handout lands in each player's notes, marked as from the DM. A handout can also be pinned to the board.

Only the GM and co-owners have the `Handouts` tab. Open it from `Notes`, or from the `Handouts` button in GM tools (the More row).

![The Handouts tab: each handout has Show to…, Pin to the board, Change and Delete](img/09-handouts.webp)

### Write a handout

1. Press `+ New handout`.
2. Enter a title (up to 80 characters, for example "The innkeeper's letter") and text (up to 8000 characters, Markdown works).
3. Optionally `Add a picture`. It is shrunk to fit. `Remove picture` takes it off.
4. Press `Save handout`.

A handout is yours alone until you show it. Each card shows its status: "Shown to everyone", "Shown to <names>" or "Not shown yet", plus "pinned to the board" and "N in players' notes". The card buttons are `Show to…`, `Pin to the board` (it reads `Pinned` and is disabled once pinned), `Change` and `Delete`. `Delete` asks "Sure?" and removes the pins too.

### Show to…

`Show to…` is available in a lobby. It opens the popup `Show "<title>" to`. Pick `Everyone`, or tick players one by one (players who already have it are disabled and marked "(has it)"), then press `Show to the ones ticked`. If no players are set up, the popup says "No players set up yet (GM tools › Players)."

Toasts: "Shown to everyone. It's in their notes now." / "Shown to N players. It's in their notes now." / "They already have it." Players also get "The GM shared a note: <title>. It's in your Notes." A pip appears on the `Notes` button. If you edit the handout later, copies the players have not edited update too, as do pinned copies.

### Pin to the board

`Pin to the board` puts a parchment note on the board at the centre of your screen. The toast reads "Pinned to the board. Players double-click it to read it; it goes into their notes." The text on a pinned note is cut at 6000 characters, so a very long handout shows shortened on the board.

- Players double-click the note to read it. It is copied into their notes ("Added to your notes.", not for spectators).
- Players can also right-click it and choose `Read it`.
- A GM double-click opens the editor.

## See also

- [Dice and rolls](05-dice-and-rolls.md)
- [Turn order and fights](10-turn-order-and-fights.md)
- [Scenes and campaigns](11-scenes-and-campaigns.md)
- [Music](13-music.md)
- [Look and accessibility](16-look-and-accessibility.md)
- [Keyboard shortcuts](20-keyboard-shortcuts.md)
