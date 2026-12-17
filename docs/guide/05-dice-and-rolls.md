# Dice and rolls

This page covers the dice panel, typed rolls, the one-roll-only modifiers, hidden and saved rolls, the roll log and the table rules that shape every roll.

Spectators cannot roll. Everyone else (owner, co-owners, players) rolls the same way.

## The dice panel

The panel `Dice and rolls` holds the quick dice, the roll box and the roll log.

![The dice panel with the quick dice, the roll box and the log](img/05-dice-panel.webp)

1. Click a die to add one to your roll. A count pip shows on each die.
2. Right-click a die, or Shift-click it, to take one away.
3. Press the send button (title `Roll or send (Enter)`) or press Enter.

The quick dice are d3, d4, d6, d8, d10, d12, d20, d100 and dF. The dice your game system usually uses are highlighted. The others are greyed (title "not usually used in <System>") but still work.

If the roll box already holds text, the dice buttons are blocked until you send or clear it: "Your message has text in it. Send or clear it to build a roll from dice."

On a phone or tablet:
- The panel is the dice sheet at the bottom. The handle `Show the roll log and table` opens the log. Swipe the panel up for the log and down to tuck it away.
- Long-press a die to remove one.
- Rolling buzzes your phone if `Dice feel` is on (see below).
- A roll made from a character sheet closes the sheet so you see the dice.

## The roll box

The roll box takes a roll expression or a chat message. Its placeholder reads "Tap dice, or type 2d6+3, cc60, a message".

- Anything that parses as a roll is rolled. Anything else is sent as a chat message, cut to 500 characters.
- A leading `/r` or `/roll` is ignored, so `/r 2d6` works.
- `/w <name> text` (or `/whisper`) sends a whisper. With no matching name you get "Start with a player's name, like /w Kira Meet me at the gate." See [Chat, notes and handouts](09-chat-notes-handouts.md).
- A roll expression can be at most 120 characters. The box accepts more, but anything over 120 is not rolled.
- A bad roll shows `"<expr>" isn't a roll. Open Roll guide for examples.`

The button `Roll guide` opens a dialog with working examples for each system. Click an example to put it in the roll box (title "Put this in the roll box"). The header reads "This table plays <name>." followed by the system's hint.

## Typed dice expressions

These work in every game system.

| Form | Meaning |
|---|---|
| `2d6+3` | Dice plus a flat number. |
| `d%` | A percentile die. |
| `dF` or `4dF` | Fate dice. They cannot be combined with `!` or keep. |
| `1d8!` | Exploding dice: a maximum roll adds another die. |
| `4d6kh3` / `2d20kl1` | Keep the highest or lowest N dice. |
| `8d10>=7` | A pool: counts dice at or above 7. `!` is allowed. |
| `1d20+5 vs 15` | Compare the total with a target number (-9999 to 9999). |

Limits:
- 1 to 100 dice per term.
- 2 to 1000 sides.
- At most 20 terms.
- Flat numbers up to 9999.

With `vs`, the result reads either pass or fail, or degrees of success. The table rule `Rolls with "vs" a target show` chooses which. Pathfinder 2e uses degrees by default: a result 10 or more over the target is a critical success, 10 or more under is a critical failure, and a natural 20 or 1 moves the result one step.

## System roll forms

Each system adds its own typed forms with their own result wording. They are listed per system on [Game systems](07-game-systems.md). The short version:

| System | Form | Result |
|---|---|---|
| Plain dice, D&D 5e | `ds` | Death save. |
| Pathfinder 2e | `1d20+5 vs 15` | Degrees of success. |
| Call of Cthulhu 7e | `cc60`, `cc60b1`, `cc60p2` | Roll under with bonus or penalty dice. |
| Daggerheart | `dh+2`, `dha+2`, `dhd+2` | Hope and Fear dice. |
| Powered by the Apocalypse | `pbta+1` | 2d6 with Strong hit, Weak hit, Miss. |
| Blades in the Dark | `fitd3` | Dice pool, highest die counts. |
| Vampire 5e | `v5:7h2` | Pool with hunger dice. |
| Shadowrun | `sr12`, `sr12e` | Pool of hits, with glitches. |
| Savage Worlds | `sw8+1` | Trait die plus Wild Die. |
| Fate | `4dF+2` | Ladder result with shifts. |

The Roll guide does not list `d%`, `kl`, `!` inside pools, `dhd`, a bare `pbta`, or the `/w` and `/r` commands, though all of them work.

## Switching the game system

The table plays one system at a time. Quick dice, modifiers, the Roll guide, the system emblem, movement rules and fonts follow it.

1. The owner or a co-owner opens `GM tools` and then the table rules, tab `System`.
2. Pick the system in `Game system` and press `Use this system's rules`. The toast reads "Loaded <System> rules. Press Save rules to use them."
3. Press `Save rules`.

Loading a system preset resets the rules in the dialog to that system's defaults. Everyone sees a veil "Switching to <system name>" while the table changes. The veil is shortened when reduced motion is on.

Everyone has a system button next to the dice (emblem, name and an arrow, title "<name>: its own quick rolls"). It opens a menu of that system's extra rolls. An entry that contains `|` is put in the roll box for you to finish. The others roll straight away. In a solo table you choose the system yourself.

The eleven systems are Plain dice (generic), D&D 5e, Pathfinder 2e, Call of Cthulhu 7e, Daggerheart, Powered by the Apocalypse, Blades in the Dark, Vampire 5e, Shadowrun, Savage Worlds and Fate.

## Next roll only

The chip next to the dice opens `Next roll only`. Its modifiers apply to the next roll they fit, then reset. They also reset when the system changes. The chip's label lists the modifiers that are waiting (title "For the next roll: ... Click to change.").

| System | Modifiers |
|---|---|
| Plain dice, D&D 5e | Advantage, Disadvantage, `Crit ×2` (doubles the dice). |
| Pathfinder 2e | Fortune, Misfortune, `Crit ×2` (doubles the total). |
| Call of Cthulhu 7e | Bonus die (1 or 2), Penalty die (1 or 2). They cancel each other. |
| Daggerheart | Advantage (+d6), Disadvantage (-d6), `Crit damage`. |
| Powered by the Apocalypse | Advantage (3d6 keep 2), Disadvantage, forward of +1, +2, -1 or -2. |
| Blades in the Dark | +1d or +2d. |
| Vampire 5e | +1 to +3 dice. |
| Shadowrun | `Edge` (sixes explode), +1 to +4 dice. |
| Savage Worlds | A situational modifier (+2, +4, -2, -4), `Raise +d6`. |
| Fate | Invoke +2, +4 or +6. |

On a plain roll, advantage turns the first single die (a d20) into two dice and keeps the higher. With several dice and no single die, the whole roll is rolled twice. The roll label names what was applied, for example "Critical, doubled" or "Bonus and penalty dice cancel".

Conditions on a character sheet (poisoned, prone and the like) also adjust that sheet's rolls: advantage, penalties, fewer dice or an automatic failure. See [Character sheets](06-character-sheets.md).

## Hidden rolls

Turn on the chip `Hidden` (title "Roll in secret: the table sees question marks until you reveal it") to roll in secret. The chip appears only in the Table chat.

- The toast reads "Hidden rolls on. The table sees question marks until you reveal a roll." and "Hidden rolls off." when you switch back.
- The table sees "?" for the total and the dice.
- Your log entry reads "Hidden roll" or "Hidden from the table" and has a button `Reveal to the table`. After you press it, the entry reads "Revealed".
- Revealing plays the critical sound and effect, if the roll was one.
- Your account keeps your last 60 hidden rolls for this table.
- System effects tied to a roll (Fear, Hope, Hunger, stress) run about 1.5 seconds later.

## My rolls (saved rolls)

`My rolls` keeps rolls you make often, saved to your account so they follow you between tables. In a solo table they are saved in the browser. The dialog says "Rolls you make often, saved to your account. Tap one to roll it."

1. Open `My rolls` (it shows a count).
2. Press `New roll`.
3. Fill in `Name` (up to 40 characters), then either the builder (dice 1 to 100, a die from d4 to d100, a modifier from -999 to 999) or the `Roll` field (up to 120 characters, default `1d20`).
4. Press `Save roll`.

Tap a roll's button (title "Roll <name>") to roll it. Each row also has `Edit` and `Delete`; Delete asks "Sure?" once. Saving a roll under an existing name replaces it. Errors: "Give the roll a name." and "Use a roll like 1d20+2, 2d6+1d4-1 or cc60. Roll guide lists them all."

With nothing saved the dialog reads "Save rolls you make often, like Strength 1d20+2, and roll them with one tap."

`Export .txt` writes `critter-rolls.txt`, one `Name: expression` per line, with `#` comment lines. `Import .txt` reads the same format (up to 200000 bytes) and reports "Imported N roll(s), skipped N unreadable line(s)." If your browser cannot download, a dialog shows the text to copy into a file yourself.

## The roll log

The log shows rolls, chat messages and system notes. It keeps the 200 newest entries and is read out by screen readers according to the setting `Read out new messages and rolls` (see [Look and accessibility](16-look-and-accessibility.md)). Spectators see it too.

A roll entry shows the total, the label, the expression, an outcome badge and a chip per die. Die chips are marked "(rerolled)", "(reroll)", "(bonus die)", "(not counted)" or "(dropped)". Notes such as "2 rerolled" or "1 bonus die" appear under the total. Critical rolls carry the badge `Critical success` or `Critical failure`. A roll that was undone shows `Undone`.

Rolls made from a sheet, or with its token selected, show that sheet's picture and name. Shop entries carry `Undo` (GM) and `Shop` buttons, and loot entries a `Purse` button; see [Camp, party and shops](14-camp-party-shops.md).

You can drag a roll entry onto a token on the board to apply its total as damage. Right-click an entry for reply, reactions, copy and delete; see [Chat, notes and handouts](09-chat-notes-handouts.md).

An empty log reads "No rolls yet. Tap dice below to build a roll, then send it."

## Dice on screen

Rolls use 3D physics dice for d3, d4, d6, d8, d10, d12, d20, the tens and units pair for d100, and Fate dice (+, - or blank). A 2D fallback is used if 3D is not available. At most 30 dice are shown for one roll. The dice are skipped when the tab is hidden or reduced motion is on. Hidden rolls show "?".

When dice land, a pop-up shows for 2.5 seconds with the roller's name and label, the total and a tag such as the outcome text, `Critical success` or `Hidden roll`.

### Critical effects

A critical success plays a warm wash, a light beam, rays, a halo and gold sparks for 2.8 seconds, with a chord and bells. A critical failure plays a red vignette, cracks and debris for 2.0 seconds, a 480 ms screen shake and a sour sting. The shake is dropped with reduced motion. Everyone at the table sees the effect, unless they turned on `Hide screen effects on my screen`.

### Dice sound and dice feel

`Settings` (the gear) holds `Dice sound`: a mute button and a volume slider from 0 to 100, default 60. Letting go of the slider plays a rattle. The sound is a dice-on-wood recording; if it cannot be decoded, synthesised clacks play instead.

On touch devices `Dice feel` adds two options:
- `Buzz when your dice hit the table`. Only your own rolls buzz.
- `Tilt the phone to steer the dice, toss it to make them jump`. This needs motion sensors. On iPhone the first tap on the dice panel asks for permission. If you deny it, a toast explains how to allow it again under Settings, Apps, Safari.

`Your turn alerts` ("Tell me when it's my turn while Critter VTT is in the background") is in the same menu where turn alerts are possible.

## Table rules for rolls

The owner and co-owners shape every roll in the table rules dialog (`GM tools`, then the rules). Other people see the rules read-only: "Only the lobby owner can change these. They apply to every roll in this lobby." The tabs are `System`, `Rolls` and `Backup`. Press `Save rules` to apply changes; the toast reads "Table rules saved."

If a field is wrong you see "Fix the highlighted fields. Values look like 1, 2 or 5-6, dice like 2d6, and every label needs a name."

### Critical rolls

The note reads "Checked top to bottom. The first rule that matches wins." Each rule sets `Critical success` or `Critical failure` and one condition:
- a die shows (any die, or d4 to d100) the values you give, for example `1, 2, 5-6`
- two dice both show those values
- two dice match
- the total is at least a number
- the total is at most a number

You can have up to 12 rules. `Preview success` and `Preview failure` play the effect. `Remove` deletes a rule. Plain dice and D&D 5e start with a d20 showing 20 as a success and 1 as a failure. Other systems load their own rules.

### Automatic conditions

The note reads "Rerolls happen before bonus dice." A condition either rerolls a die or adds another die to it when it shows certain values, for example rerolling 1s or exploding 6s. Each has the checkboxes `Rule is on` and either `Reroll again if it repeats` or `New dice can trigger this again`. Up to 12 conditions.

### Result labels

Result labels name a plain roll by its total, for example 10+ on 2d6 as "Strong hit". A row reads: rolls of [dice] totalling [min] to [max] read [label] as [success, mixed result, failure, critical success, critical failure or note]. Up to 16 labels, each up to 30 characters.

### Export and import rules

`Export rules` saves `critter-rules.json` (with the lobby code in the name when you are in a lobby). `Import rules` reads one back (up to 100000 bytes). After importing, press `Save rules` to use them. A wrong file shows "That file doesn't contain Critter VTT table rules. Export rules from a table to get one."

`Credits` in the same footer lists licences; see [Compendium and items](08-compendium-and-items.md).

## Limits and notes

- Rolling needs a seat that may roll. A spectator sees "You are watching. Pick a player to roll and draw."
- A roll expression longer than 120 characters is not rolled, even though the roll box lets you type more.
- Right-click on a die removes one; so does Shift-click, though the tooltip names only right-click.

## See also

- [Game systems](07-game-systems.md)
- [Character sheets](06-character-sheets.md)
- [Chat, notes and handouts](09-chat-notes-handouts.md)
- [Turn order and fights](10-turn-order-and-fights.md)
- [Look and accessibility](16-look-and-accessibility.md)
- [Keyboard shortcuts](20-keyboard-shortcuts.md)
