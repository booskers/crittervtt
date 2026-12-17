# Keyboard shortcuts

This page lists every keyboard shortcut and mouse gesture in Critter VTT, with where each one works.

Keys on the board are ignored while a text field has focus (the roll box, notes, a rename field and so on). On Mac, use Cmd where the table says Ctrl. Phones and tablets use touch gestures, listed at the end.

## Board tools

Press a letter to pick a tool. These need the board focused, no text field active and no Ctrl or Alt held. Tool buttons show the key in their tooltip, for example `Undo (Ctrl+Z)`.

| Key | Action | Scope |
|---|---|---|
| V | Select and move | board |
| H | Pan | board |
| P | Pen | board |
| L | Line | board |
| A | Arrow | board |
| R | Rectangle | board |
| O | Ellipse | board |
| T | Text (see the note below) | board |
| E | Eraser | board |
| M | Measure a line | board |
| C | Measure a cone | board |
| B | Measure a circle | board |

Drawing tools need a seat. Spectators can only pan.

### The T key

`T` has two jobs. The tool handler always runs, so pressing `T` switches to the Text tool. A second handler also runs on desktop when exactly one token is selected, or the pointer is over a token. It toggles targeting on that token.

So pressing `T` over a token targets it and also switches your tool to Text. To avoid the tool change, use `Target` in the token's right-click menu. The targeting handler ignores `T` with Ctrl, Cmd, Alt or Shift held, in text fields and on the phone layout, but the tool handler still treats Shift+T as Text.

## Board

| Key or gesture | Action | Scope |
|---|---|---|
| Esc | Clears the selection, the measurement and any open popover, and returns a fog, grid, wall or light tool to Select. The Help dialog also lists Esc as opening and closing the `Critter VTT menu`. | board |
| Ctrl+Z | Undo your last board action (also undoes applied damage within the history) | board |
| Ctrl+S | Save the table. The lobby owner, co-owners and anyone at a solo table can; Help says "lobby owner" only. Toasts: "Saved to <place>." or "Only the lobby owner and co-owners keep saves of the table." | page |
| Space (hold) + drag | Pan | board |
| Right-drag | Pan | board |
| Wheel | Scrolls the board | board |
| Ctrl+wheel | Zoom the board | board |
| Wheel with the cone tool | Cone angle plus or minus 5 degrees, from 10 to 180 | board |
| Delete or Backspace | Remove the selected shapes (you can only remove what you may touch) | board |
| PageUp, PageDown | Raise or lower selected tokens by one grid step | board |
| Alt+wheel | Raise or lower tokens under the pointer or selected, by one grid step | board |
| Shift+click | Add to the selection (selects the whole group) | board |
| Alt+click | Pick one token out of a group | board |
| Alt+drag a token | Move freely instead of the planned path | board |
| Shift while drawing | Squares for the rectangle and ellipse, 45 degree snap for lines and arrows; keeps a wall straight in the wall builder | board |
| Press and hold 0.6 s | Ping a spot. Shift as lobby owner pulls everyone's view there. | board, select or pan tool |
| Double-click | Open a token's sheet, edit your text, open a door or read a pinned note | board |

The `Shift` ping works for the lobby owner only. A co-owner who holds Shift sees "Everyone is looking here now." but no other view moves.

## Without a mouse: the token list

Press Tab past the board to reach the token list. Tab skip links also jump to the dice and chat or to the first token.

| Key | Action | Scope |
|---|---|---|
| Tab | Move between tokens | token list |
| Arrow keys | Move the token one square. Walls and tokens stop it, and a move longer than 1.6 squares of path fails. | token list |
| Enter or Space | Open the token's sheet ("This token has no sheet." if none) | token list |
| Esc | Leave the list and clear the selection | token list |
| Up arrow, Down arrow | On a marching-order grip in the token menu: reorder | token menu |

## Menus and dialogs

| Key | Action | Scope |
|---|---|---|
| Esc | Close the top popover, then dialogs and boxes (credits, export, guide, rolls, rules, images), the tour, scene settings, an encounter ghost, or the phone menu | page |
| Esc | Close an open context menu or token menu | menus |
| Up arrow, Down arrow | Move through the items of a context menu | menus |
| Context-menu key, Shift+F10 | Open the item's context menu on cards and list entries | lists |
| Enter or Space | Open the chat when it is slid away; open a card from a list | chat tab, card lists |
| Left arrow, Right arrow | Change tab in the party window. In the tour, go to the previous or next step while focus is in the tour card. | party window, tour |
| Arrow keys, + or =, - or _ | Photo crop: pan by 10 (40 with Shift), zoom by 1.1 | crop dialog |

## Roll box, chat and notes

| Key | Action | Scope |
|---|---|---|
| Enter | Roll the typed expression (for example `2d6+3`) or send the message | roll box |
| Enter on a die | Add that die to your roll | dice buttons |
| Right-click or Shift+click a die | Take one die away | dice buttons |
| Enter, Shift+Enter, Esc | Text tool box: commit, new line, cancel | text editor |
| Enter | New note (continues a list; an empty list item ends the list) | notes editor |
| Backspace at the start | Merge with the previous note | notes editor |
| Up arrow, Down arrow at the edges | Move to the neighbour note | notes editor |
| Esc | Finish editing a note; also clears the notes search | notes |
| Enter, Esc | Confirm or cancel a session rename | notes |

## Camp

| Key | Action | Scope |
|---|---|---|
| Arrow keys | Move the selected piece by 0.2 (1 with Shift) | camp editor |
| Delete or Backspace | Delete the selected piece | camp editor |
| Esc | Leave the camp, or close a camp dialog | camp |

## Phones and tablets

Phones do not use the keys above. On phone and tablet layouts:

| Gesture | Action |
|---|---|
| Drag one finger | Pan |
| Pinch | Zoom |
| Double-tap | Zoom in (x1.8); on a token, open its sheet |
| Two-finger tap | Zoom out |
| Long-press a token, note, door or drawing (600 ms) | Open its menu |
| Long-press empty board (600 ms) | Ping |
| Long-press a die | Remove one die |
| Long-press a chat entry (550 ms) | Open its menu |
| Swipe sideways (80 px) or the back arrow | Close a window page |
| Drag a sheet down from the top 72 px | Close a dialog sheet |
| Back gesture or button | Close one thing at a time, then "Go back once more to leave Critter VTT." |

The `T` target key does not work in the phone layout. Use `Target` in the token menu.

## See also

- [Map and tokens](03-map-and-tokens.md)
- [Dice and rolls](05-dice-and-rolls.md)
- [Chat, notes and handouts](09-chat-notes-handouts.md)
- [Look and accessibility](16-look-and-accessibility.md)
- [Android and iPhone](18-android-and-iphone.md)
