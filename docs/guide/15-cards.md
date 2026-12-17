# Cards

Critter VTT has decks, hands, discard piles and cards on the board for playing cards, tarot and decks you design yourself.

Every card is in exactly one place: a deck, a hand, a discard pile or the board. Only the GM's page (the lobby owner or a co-owner) moves cards, so a player's draw is a request the GM's page carries out. While it is pending a toast says "Still working on that..." or "Still drawing your last card...".

## Start a deck (GM)

1. Open the DM popover, go to the `Tools` tab, and under `More` press `Cards`. With no deck on the table this opens the dialog "New deck of cards". Once a deck exists, the same button opens the cards tray.
2. Choose the `Kind`: Playing cards with jokers, Playing cards with no jokers, Tarot (78 cards), or one of your own designs.
3. Optionally give it a `Name (optional)`, for example `Fate deck` or `Initiative`.
4. Choose `Hands`: "The GM sees every hand" or "Hidden from the GM too (versus)". This choice locks once a card is dealt or played.
5. Choose `Belongs to`: the table, or one player. A player's own deck is theirs to draw, shuffle and search.
6. Press `Put it on the table`. The deck arrives shuffled.

Hands and the deck order are hidden on screen, not locked. Someone using the browser's developer tools could peek.

## The cards tray

The tray sits at the bottom of the screen with the label `Cards`. It shows once any deck exists. The first button hides or shows it (titles "Hide the cards" and "Show the cards"). When it is shut it shows how many cards you hold.

- Deck tabs along the top, one per deck. A tab ends in "(yours)" or "<name>'s" for a personal deck, and a pip counts the cards in your hand.
- The deck stack and the discard stack. Click or right-click either one to open its menu. The number on the stack is how many cards it holds.
- Your hand as a fan (aria-label "Your hand: N cards"). Cards you hold face down for the GM appear as backs.

![The cards tray: the deck, the discard pile and a hand of five cards](img/15-cards-tray.webp)

### Play from your hand

- Drag a card onto the board. It grows to board size as you drag.
- Or select a card with the arrow keys and press Enter to play it face up in the middle of your view. Delete or Backspace discards it.
- Right-click a card (or press the context-menu key, or Shift+F10) for its menu: `Play face up`, `Play face down`, `Discard`, `Give to <name>`, `Show everyone`, `Show only <name>`, `On top of <deck>`, `Under <deck>` and `Sort my hand`. Showing a card keeps it in your hand and posts it in the chat. "Shown to <name> only." confirms a private show.
- `Sort my hand` orders the cards, and "Keep the order I drew" turns that off. This setting is yours only.

A card the GM calls blind appears as "Only the GM knows this card". You hold it face down.

### Cards on the board

Right-click a card on the board for its menu: `Turn face down` or `Turn face up`, `Tap (turn sideways)` or `Untap (straighten)`, `Take into your hand`, `Discard`, `On top of <deck>`, `Under <deck>`, `Shuffle into <deck>`, `Bring to front` and `Send to back`. The GM also gets "Back to <name>'s hand". You can use the menu only on cards you may touch: the GM can move all of them, a player moves cards they played. Otherwise it says "Nothing to do: it is someone else's card".

### Deck and discard menus

| Item | What it does |
|---|---|
| `Draw a card` | Take the top card |
| `Draw several...` | Take up to 10 |
| `Shuffle` | Shuffle the deck |
| `Deal...` | "Deal from <deck>": choose the source (top of the deck or the discard), "Cards each" (1 to 10) and who gets cards |
| `Look at the top cards...` | Peek at 1 to 10. "Newest first. Only you see this." |
| `Search the deck` | Pick a card out of the deck |
| `Players may draw: on` or `off` | GM. Lets players draw from the table's deck |
| `Hands: the GM sees them` or `Hands: hidden from the GM` | GM. Locked once play has started |
| `Give this deck to...` | GM. Change who the deck belongs to |
| `Gather all cards and shuffle` | GM. Asks "Gather every hand and table card?" |
| `Put this deck away` | GM. Asks "Remove the deck and all its cards?" |

The discard menu has `Look through` ("Discard pile"), `Take back <card>` for the top card, and `Shuffle into <deck>`. `Deal...`, `Look at the top cards...` and `Search the deck` belong to whoever runs the deck: the GM for the table's deck, the owner for a personal deck.

A personal deck belongs to its owner, who draws, shuffles and searches it. Others draw from it only when the owner allows it.

## The GM's cards menu

The cog in the tray (title "Cards for the table: new deck, clear, badges") opens a menu for the GM.

- `New deck...` opens the dialog above.
- `Versus game...` sets up a deck whose hands nobody else sees, not even the GM, and deals at once. Fill in a `Name (optional)` such as `Poker night`, "Cards each" (0 to 10) and pick at least two players ("Pick two players or more." appears otherwise). A checkbox "Use a card mat on this scene (felt, cards snap to a loose grid)" adds a mat to the current scene.
- `Deck designer...` opens the designer (see below).
- "<deck>: look at <name>'s hand" lets the GM look at a hand when hands are open to the GM.
- `Clear the cards off this scene` removes the cards lying on the board.
- "<deck>: <name>'s hand back" returns that hand to the deck.
- "Card badges on tokens: on" or "off" switches card badges on tokens for the table.
- "Four-colour suits (this device): on" or "off" gives each suit its own colour on this device only.

## Deck designer (GM)

The `Deck designer` window builds your own decks. It works for the GM, a co-owner or a solo player. Anyone else gets the toast "Only the GM designs decks." Here "GM" means owner or co-owner.

Open it from the cog menu in the tray with `Deck designer...`. The tray only shows once a deck is on the table, so make a first deck with `Cards` and the standard kind if the table has none yet.

Your designs live in a personal library, not in the table. You put a frozen copy on the table, then deal decks from that copy. A change to the design reaches the table only when you update it.

### The library

The window opens on `Your library` and shows "Pictures: X of 24 MB used."

- `New design` starts an editor. A new design has one card, "First card".
- `Import .critterdeck` loads a file of up to 30 MB. The toast says "Deck imported." A bad file says "That isn't a Critter deck file."
- Each design has `Edit`, `Add to table` (title "Put a frozen copy of this design on the table"), `Export` (saves a `.critterdeck` file) and `Delete`, which asks "Delete for good?" and is refused while a deck of that design is on the table.
- If Critter VTT closed with unsaved work, a row "<name>: not saved" offers `Open and save` or `Discard` ("Discard it?").
- Once a design is on the table, `Add to table` becomes `Update on table`. That replaces the table's copy and gathers and shuffles all its decks. It is refused while cards of the design are out in hands, discards or on the board: gather them first with `Gather all cards and shuffle`.

The list `On this table` shows each design with its decks. `New deck` deals out a deck of that design and `Take off` removes it (disabled while a deck uses it).

A table holds up to 12 designs and 16 MB of design pictures.

### The editor

Changes save by themselves about 1.5 seconds after the last one. The status shows "Saving...", "Not saved yet", "Not saved" or "Saved", followed by the picture budget. `Library` (title "Back to your designs (saves first)") returns to the list.

The deck:

- `Deck name` (up to 40 characters, default "My deck").
- `Card size`: Poker (63 x 88 mm), Tarot (70 x 121 mm), Mini (44 x 63 mm) or Square.
- `Frame colour`. When the colour is too light for the card text, a line says "Contrast X:1 on the card: too light for its text." and `Darken it` fixes it. The target is 4.5:1.
- `Description` (up to 300 characters).

The back:

- `Back colour`, `Back pattern` (Dots, Lines, Grid, Plain) and `Back emblem` (20 icons such as crown, moon, dragon spiral and flame).
- `Back picture...`, then `Change back picture` or `No back picture`.

The cards (up to 200 in a design):

- `Add card` adds "New card".
- `Paste CSV` opens "Paste cards". Type one card per line as title, text, value, suit, copies, separated by commas, tabs or semicolons. Put text with commas in quotes. You can copy columns from a spreadsheet and paste them. A first line starting with `title` is skipped, and `\n` in the text becomes a new line.
- `Pictures → cards` makes one card per picture, named after the file. `Folder → cards` does the same for every picture in a folder and is hidden on phones. You can also drop pictures or a folder anywhere on the window.
- Select a card in the list to edit it under `This card`: Title (40), Value (up to 4 characters, shown in the corner), `Suit or category` (20), Copies (1 to 20), and Text (up to 400 characters, with `**bold**`, `*italic*` and `- ` lists).
- A card can have its own `Picture...` and its own back with `Own back...`. `Deck's back` returns it to the deck's back. `Duplicate` and `Remove card` do what they say.

Pictures shrink to 400 px wide and pictures over 8192 pixels are left out with a toast. One design holds up to 8 MB of pictures and the library up to 24 MB.

### Share and back up a design

There is no live sharing between tables. To give a design to another GM, press `Export` and send them the `.critterdeck` file, which they load with `Import .critterdeck`. Designs on the table are included in table backups.

## On phones and tablets

The tray and menus work by touch. The `Folder → cards` button in the designer is hidden on phones.

## See also

- [Dice and rolls](05-dice-and-rolls.md)
- [Turn order and fights](10-turn-order-and-fights.md)
- [Map and tokens](03-map-and-tokens.md)
- [Saves, rewind and backups](12-saves-rewind-backups.md)
