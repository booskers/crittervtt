# Interactive objects

An object is a thing at the table that does something: a lever that opens a door, a potion that heals whoever drinks it, a trap that hurts everyone standing on it. The GM writes each object as a short script. Players use them with buttons, the same way they use any other menu.

Objects work in all 11 game systems. Healing, damage and conditions use the sheet's health where the system has it.

**Preview:** the Object workshop, where a GM writes and tests objects, is not built yet. Until it arrives, new objects can only be made in developer mode (see [Making an object](#making-an-object) below). Everything else on this page already works.

## Where an object can be

An object is always in one of three places:

- **In someone's tray.** The objects tray sits at the bottom of the screen next to the cards tray. Its round potion button hides or shows it ("Hide your objects" / "Show your objects"), and the label counts how many objects you hold.
- **On the map**, as a piece with its own picture. It can change its picture as it changes (a lever up or down).
- **On a character sheet**, carried as gear.

The tray header says "stopped" when the GM has stopped all objects, and "waiting for the GM" when no GM page is open to run them. Objects only act while a GM page is open.

## Use an object

- In the tray, each object shows its buttons (for example `Pull` or `Drink`). Press one to use it.
- On the map, click or right-click the piece for its menu. Its buttons come first.
- `Look closer` opens the object's close-up, a small window it draws itself. On a phone it opens as a sheet from the bottom. Esc or the close button shuts it.

Every object has a name and a short description, so it also works with the keyboard token list and screen readers.

## Move an object

From the tray menu (the `More` button next to the object):

- `Put it on the map` places it in the middle of your view.
- `Hand to <name>` gives it to another person at the table.
- `Attach to <sheet>` puts it on one of your character sheets.

From the piece menu on the map:

- `Pick it up` takes it into your tray. If the GM locked it, the item reads "Locked by the GM".

Spectators can look at objects but not move them.

## GM: run the objects

The GM's tray header has a gear button, "Objects at this table: log, undo, stop". It opens the objects panel:

- **Stop all objects** freezes every object at once. `Let objects run again` starts them again.
- **The log** lists everything an object did, for example "Spike trap: hurt Gemma (−3 → 2/5)". Each entry has an undo button. Undo puts back every change in that entry, so one undo restores all the sheets a trap hit.
- Each object shows where it is: on the map, on a sheet, or with a person.

If you have the table open in two tabs, only one of them runs the objects. The other says "Another of your tabs runs the objects: its log is there."

The GM's menus have more items (in the tray `More` menu, or `More for the GM…` on a piece):

- `Lock it (players can't pick it up)` / `Let players pick it up`
- `Stop this object` / `Let it run again`
- `Delete it` (asks first)
- `Link to…` and `Draw an area…` (see below)

## GM: links and targets

`Link to…` opens a dialog with two parts.

**Works on** picks whose sheet the object's healing, damage and conditions hit when its script doesn't say:

- `Whoever uses it`: the person who pressed the button or walked in.
- `Whoever holds it`: the holder of the object.
- `Every token in its area`: see areas below.
- A token on this or another scene.
- `The usual`: whoever uses it for an object on the map, the holder for one in a tray or on a sheet.

**Sends its signals to** ties it to other objects, up to 8. When this object sends a signal, every linked object hears it. A lever linked to a trap can set the trap off. A chain of signals stops after 3 hops, so two objects can't ping each other forever.

Only the GM sets links and targets. The script can use them but not change them.

## GM: areas

An object can own one area per scene: a rectangle, circle or polygon on the map. Use it for traps, auras, pressure plates or a room that whispers.

1. Open the object's menu and choose `Draw an area…` (or `Area on this scene…` once it has one).
2. Pick `Draw a rectangle`, `Draw a circle` or `Draw a polygon`.
3. Rectangle and circle: drag across the map. Polygon: click the corners, then click the first corner again, double-click or press Enter.
4. Esc or the `Cancel` button in the hint stops drawing without changing anything.

`Remove its area here` deletes the area on the current scene.

The GM sees areas as dashed blue outlines. Players don't see them unless the object chooses to show its area; then everyone sees it in red. Hidden areas are hidden on screen only, so a player using the browser's developer tools could find them.

When a token walks in or out of the area, the object hears it. With "Every token in its area", one action hits every token inside, up to 20 at a time.

An area works without a picture on the map, so a trap can be invisible.

## Making an object

An object is a script that describes itself:

```js
object({
  label: 'Iron lever',
  state: { down: false },
  describe: s => s.down ? 'An iron lever, pulled down.' : 'An iron lever, pointing up.',
  actions: s => [s.down ? 'Push up' : 'Pull'],
  onEvent(ev, s) {
    if (ev.type === 'action') {
      const down = !s.down;
      return {
        state: { down },
        actions: [{ do: 'chat', text: down ? 'A door grinds open.' : 'The lever goes back up.' }, { do: 'signal' }],
      };
    }
  },
});
```

- `label` and `describe` are required: they are the name and the description everyone sees and hears.
- `actions` are the buttons. `onEvent` runs when someone presses one, and when something the object listens for happens (`listen: ['chat', 'roll', 'enter', 'leave', 'near', 'scene', 'area']`).
- `onEvent` returns the new state and a list of things to do: `chat`, `whisper`, `roll`, `heal`, `damage`, `cond` and `signal`. `heal`, `damage` and `cond` take `to`: `'user'`, `'holder'`, `'area'`, `'link'` or a token, otherwise the target set in `Link to…` applies.
- `render(state)` can draw the close-up as HTML. Buttons with `data-act="Pull"` press that action.

Each object runs in a sealed sandbox. It can't reach the page, your saved data or the internet. It only asks Critter to do things, and Critter checks every request and limits how often an object may act.

Until the workshop arrives, a GM can make objects in developer mode: open the table with `?objsdev=1` added to the address, then in the browser console call `__objs.make(code)` with the script as text. This is meant for testing, and it will be replaced by the workshop.

## Saves

Objects, their state, links and areas are part of the table. They go into autosaves, Rewind and table exports, the same as sheets and drawings.
