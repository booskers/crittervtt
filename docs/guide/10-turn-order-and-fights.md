# Turn order and fights

This page covers running a fight: the turn order, group initiative, conditions with durations, targets and applying damage, trackers (Fear and clocks), random tables and the encounter builder.

Where a role is not named, everyone can do it. "GM" means the lobby owner or a co-owner. Without a lobby you have the GM's powers.

## The turn order

The turn order lists who acts, in order, and counts rounds. The GM starts a fight with `Start a fight` on the window bar (the button reads `Turns` once a fight runs). Before that, a player who tries to roll initiative sees "Initiative opens when the lobby owner starts a fight."

![The turn order mid-fight, with condition icons and a reminder](img/10-turn-order.webp)

The window title reads `Turn order · round N`. In systems without initiative it reads `Spotlight · scene N`. Closing the window only hides it for you. `Turns` on the bar shows it again.

### Rows

Each row has a marker, a value, a name and these controls:

- The value is an `initiative` number. The GM can edit it. Everyone else reads it.
- `Roll initiative` (dice icon) rolls for that row. You can use it on your own row, and the GM can use it on any NPC row.
- `Move up` (up arrow) lifts a row. The GM sees it in spotlight mode.
- `Remove from the order` (the `×`) is for the GM and for your own row.
- Condition icons show the first four conditions, then "+N".

Click a row as GM to jump to it. This runs the end-of-turn and start-of-turn condition ticks along the way.

### Join and roll

If you are not in the list, the footer offers `Roll initiative`, `Join (<note> <value>)` or `Join`, depending on the system. The GM adds NPCs and monsters with the `Add an NPC or monster` form (name up to 30 characters, a `Bonus` number, then `Add`). In roll mode an added NPC rolls on its own. You can also choose `Roll initiative` in a token's right-click menu ("Straight into the turn order").

GM controls in the footer:

- `Previous` and `Next turn` (`Pass the spotlight` in spotlight mode).
- `Deal cards` in action-card mode.
- `End the fight`, which asks you to click again ("Click again to end").

The list is empty until someone joins: "Nobody has joined yet."

### How each system sets initiative

| System | Mode | How initiative is set |
|---|---|---|
| Plain dice | roll | 1d20 plus the sheet stat whose name contains "init" |
| D&D 5e | roll | 1d20 + DEX modifier + the sheet's initiative bonus |
| Pathfinder 2e | roll | 1d20 + WIS + Perception rank and level if trained (note "Perception"); NPCs use 1d20 + their Perception |
| Call of Cthulhu 7e | value | your DEX, default 50 |
| Vampire (V5) | value | Dexterity + Wits (NPCs use their own value, default 5) |
| Shadowrun | roll | 1d6 + Reaction + Intuition (3 each if empty) |
| Fate | value | your Notice or Empathy rating |
| Savage Worlds | cards | an action card from a 52-card deck plus 2 Jokers |
| Daggerheart, Powered by the Apocalypse, Blades in the Dark | spotlight | none; the GM passes the spotlight |

Hints in the window tell you the mode: "Roll initiative from your sheet or with the button below." (roll), "Join with your <note> from your sheet." (value), "The lobby owner deals action cards each round. Highest card acts first; a Joker acts whenever it likes." (cards) and "No initiative in this system: the GM passes the spotlight." (spotlight).

Ties break by value, then bonus, then name. In cards mode, the deck is dealt again each round. Cards rank high to low, then by suit, and a Joker is highest. The deck reshuffles after a Joker. An NPC added when the deck is empty gets no card.

There is no delay, ready or hold action. To reorder, the GM edits a value, uses `Move up` in spotlight mode, or clicks a row.

### Following the turn

- The active token glows. A group entry lights every token of the group, and a player entry lights that player's linked character token.
- Your turn gives you the toast "It's your turn." with a click sound and a buzz on phones.
- The checkbox `Follow whoever has the turn` (in the select tool's flyout and the turn order) moves your view to the active token and says "Following <name>". Each person chooses this for their own view.
- If you turn on turn alerts in `Settings`, a tab in the background raises an alert when it is your turn. The alert always reads "It's your turn at the table." It never carries the campaign title.

On phones the turn order is a full-page window from the menu.

## Group initiative

The GM can tie tokens into a group so they move and act as one.

1. Select tokens with the rectangle or lasso, then open `GM tools > Groups` and press `Group N tokens`. Name the group (up to 30 characters).
2. In the Groups list, `Select` picks the whole group, `Initiative` rolls once for it, and `Ungroup` frees the tokens where they stand.
3. The same actions are in the token menu: `Select <group>`, `Roll group initiative` ("One roll for the whole group") and `Ungroup`.

A group row reads "<name> (count)" and uses the first token's sheet initiative rule. Rolling group initiative starts the fight if it has not started. The empty list says "No groups on the board yet." Shift-click selects a whole group, and Alt-click picks one token out of it.

## Conditions

Each game system has its own condition list. A condition on a sheet changes that sheet's rolls (advantage, disadvantage, automatic failure, modifiers or dice) and sometimes movement. A sheet with no automatic effect says "(no automatic effect on rolls)" in the tooltip.

Open conditions in the sheet's `Conditions` box ("Add or remove conditions") or in the token menu `Conditions`. Click a chip to switch it on or off. Conditions with a value count up on each click, then switch off. The token shows up to 7 badges, then "+N". Roll cards carry tags such as "Poisoned" or "fails automatically", and advantage and disadvantage cancel with the note "advantage and disadvantage cancel".

Who can change conditions: the GM, and whoever plays that sheet. Others see "Only the lobby owner or whoever plays this can change that." A token with no sheet says "That token is not yours to change."

| System | Conditions |
|---|---|
| D&D 5e | Blinded, Charmed, Deafened, Exhaustion (to 6), Frightened, Grappled, Incapacitated, Invisible, Paralyzed, Petrified, Poisoned, Prone, Restrained, Stunned, Unconscious, Concentrating |
| Pathfinder 2e | Blinded, Clumsy, Concealed, Confused, Dazzled, Deafened, Doomed, Drained, Dying, Enfeebled, Fascinated, Fatigued, Fleeing, Frightened, Grabbed, Hidden, Immobilized, Invisible, Off-guard, Paralyzed, Persistent damage, Petrified, Prone, Quickened, Restrained, Sickened, Slowed, Stunned, Stupefied, Unconscious, Wounded |
| Daggerheart | Hidden, Restrained, Vulnerable |
| Call of Cthulhu 7e | Major wound, Prone, Unconscious, Dying, Temporary insanity, Indefinite insanity |
| Savage Worlds | Shaken, Distracted, Vulnerable, Entangled, Bound, Stunned, Prone, Incapacitated |
| Vampire (V5) | Impaired (physical), Impaired (mental), Frenzy, Torpor, Blush of life |
| Plain dice | the D&D list without Exhaustion, Charmed, Deafened, plus Bleeding, Hidden, Blessed, Concentrating |
| Powered by the Apocalypse, Blades in the Dark, Shadowrun, Fate | a short generic list with no roll effects |

Some conditions come from the sheet and say "from the sheet". V5's two Impaired conditions switch on when Health or Willpower is full. Blades' harm levels and Shadowrun's wound modifier work the same way. Pathfinder valued conditions go to 3 or 4, status penalties take the worst, and circumstance penalties stay separate.

### Durations and repeats

Each active condition has an hourglass button (title "How long <name> lasts", aria-label "Duration of <name>"). Choose:

- `Until removed`.
- `Rounds`, with `Rounds left` from 1 to 99 (default 3).
- `Next turn`, until the end of its next turn.
- `Save ends`, with a `Save` modifier and `against DC` from 1 to 40 (default DC 15, rolled as `1d20`). Only D&D 5e, Pathfinder 2e and plain dice offer it.

Then choose a repeat: `no repeat`, `start of its turn`, `end of its turn` or `start and end of its turn`. Set the dice (default `2d6`) and whether it rolls `as damage`, `as healing` or `just a roll in chat`. `Roll it now` (title "Roll the repeating effect once") rolls it by hand.

Limits you will meet: `Next turn` and `Save ends` are hidden in spotlight mode and for tokens without a sheet. A token without a sheet only counts rounds, and its repeat controls are disabled. No tooltip explains this.

### Turn reminders

When a creature's turn comes up, a card `Reminder for <name> · round N` lists its conditions with durations. It carries these buttons:

- `Roll` or `Heal` runs the repeating effect ("Roll the repeating effect now").
- `Save` with the DC ("Roll the save against this condition"). A pass ends the condition ("<condition> ends."). A fail logs "The save against <condition> fails (N against DC)".

Once per turn the owner gets the toast "<name>: <conditions> to deal with this turn." The GM gets it for NPCs. Each new round also ticks the round counters on bare tokens.

## Health bars and auras

A bar above a token shows its health: green above 50 percent, amber above 25 percent, red below. A character's bar is public. An NPC's bar shows only to the GM and whoever plays it. The numbers come from each system's sheet fields (hit points, Daggerheart's marked slots, Shadowrun's physical track, V5's health and so on).

An aura is a ring or glow around a token, set in the token menu under `Aura or light`. A soft glow is a light aura. A dashed ring with a fill is another aura. Tokens standing inside an aura glow in its colour. See [Map and tokens](03-map-and-tokens.md) for the token menu and [Fog, walls and lights](04-fog-walls-lights.md) for light.

## Targets and applying damage

### Targeting

Targeting picks the tokens your next roll aims at. Everyone sees coloured rings, one colour per seat. You can hold up to 24 targets.

- Right-click a token and choose `Target` / `Stop targeting`.
- Press `T` over a token, or with one token selected (desktop only). See [Keyboard shortcuts](20-keyboard-shortcuts.md) for what else `T` does.
- A pip on the window bar reads `<N> target(s)`. Clicking it stops targeting everything.

Toasts: "Targeting X. Your next roll can be applied to it." and "Stopped targeting X." Targets clear when you leave. On phones the `T` key does not work and no other button is on the screen, so open the token menu and pick `Target`.

### Apply to your targets

A roll card shows a strip `Apply to your targets` (on your own rolls) or `Targets` (on others' rolls). It writes the roll's total onto the targeted sheets.

| System | Buttons |
|---|---|
| Most systems (D&D 5e, Pathfinder 2e, Daggerheart, Call of Cthulhu, PbtA, Blades, Fate, plain dice) | `−N`, `½` (half, at least 1), `×2` |
| Vampire (V5) | superficial (half, rounded up) and aggravated (full) |
| Shadowrun | `physical −N`, `stun −N`, `soak first` (rolls Body plus armour) |
| Savage Worlds | `wounds −N`, `then soak (Vigor)` |

Every strip also has:

- `Heal instead`.
- `Undo` (title "Put that back (within 10 seconds)"). It disappears after 10 seconds. Later it says "Too late to undo that." Applied damage also joins the Ctrl+Z history.
- `Concentration save` after damage to a creature with the Concentrating condition (D&D 5e and plain dice). It rolls 1d20 plus the CON modifier against DC 10 or half the damage, whichever is higher.
- `Apply to all` when you have more than one target. It always applies damage as written, and not as healing or a special type.

If a target's sheet has resistance text, a `Damage type` list appears (bludgeoning, piercing, slashing, fire, cold, lightning, poison, necrotic, radiant, force, psychic, physical, stun). Text containing "immun" gives 0, "vulnerab" gives double, and "resist" gives half. Badges read "immune", "vulnerable" or "resistant". The check reads the whole text of resist, traits, notes, features, abilities, description and motives, so "no resistance to fire" counts as resistant.

Who can apply: the GM applies to anything. A player applies to their own character. A player can apply to monsters only if the GM turns on `Players apply their own damage to monsters` in `GM tools > Tools`. Otherwise the card says "waiting for the GM", and the GM sees "waiting for you" on a player's card. Toasts explain the other refusals: "That token has no sheet, so there is nothing to write the damage on." and "That sheet belongs to someone else."

### What damage does on the sheet

Applying posts "<name> applies <note> (<target>)" to the log. Undo restores only the fields it changed.

| System | Result |
|---|---|
| D&D 5e | Temporary hit points absorb first. At 0 a hit adds a death save failure (one, even on a critical hit, though the note says two count). Damage of at least the maximum is dead outright. Healing from 0 clears Unconscious and death saves. |
| Pathfinder 2e | Temporary hit points first. At 0 the creature goes Dying (limit 4 minus Doomed) and Unconscious, using Wounded. The note says a critical hit adds another dying level, but it does not. Healing from 0 adds Wounded if it was dying. |
| Plain dice | Temporary hit points first, then Unconscious at 0. |
| Call of Cthulhu | A blow of half the maximum or more is noted as a major wound (the Keeper adds the condition). At 0 with a major wound the sheet sets Dying, otherwise Unconscious. At least the maximum is dead outright. |
| Daggerheart | Uses the sheet's thresholds (minor 1, major 7, severe 13 by default) to mark 0, 1, 2 or 3 slots. With all slots marked: "down: a death move". |
| Vampire (V5) | Superficial halves (rounded up) and aggravated is full. Past the health track means incapacitated at least. |
| Shadowrun | Physical and stun tracks, with a maximum of 8 plus half Body (Willpower for stun). Full stun is Unconscious. Physical past full by more than Body is dead. |
| Savage Worlds | Compared with Toughness: below it nothing happens, at it the target is Shaken, each 4 over adds a wound. A Shaken target that takes any hit gains a wound. Wounds cap at 3. |
| Blades in the Dark | 1 marks level 1 harm, 2 marks level 2, 3 or more marks level 3. Healing clears one level. |
| PbtA and Fate | There is no health on the sheet, so a line "−N noted on <sheet>" is the record. |

## Trackers

`Trackers` on the window bar (it reads `Fear N` in Daggerheart) opens the trackers window. The window shows itself when the system is Daggerheart or any clock exists, and the GM can open it any time. Close it with `Hide the table trackers`. On phones it is a full-page window.

### Fear (Daggerheart only)

`Fear` shows 12 pips. The hint reads "The GM gains a Fear whenever a player rolls with Fear." A Daggerheart roll with Fear adds 1 automatically. The maximum is 12 and the minimum 0. Click a pip to set the count (clicking the top lit pip lowers it by one), and `Spend a Fear` ("The GM spends a Fear.") removes one. Only the GM and co-owners can change it. Players see it but cannot click.

### Clocks

Clocks track a threat, a project or a countdown ("Add a clock to track a threat, a project or a countdown."). Players see "No clocks yet." when there are none.

1. Type a `Clock name` (up to 40 characters).
2. Choose `Segments`: 4, 6, 8, 10 or 12.
3. Press `Add clock`.

Click a wedge to set how much of the clock is filled. Its label reads "N of M". `Remove` deletes it. Only the GM and co-owners add, fill or remove clocks. These are the only two trackers. Hope, stress, hunger and similar live on the character sheets, not here.

## Random tables

Random tables are in `GM tools > Tools`, section `Random tables`. They are for the GM.

- `Encounter` rolls an encounter, with a `Range` list: D&D 5e by CR (up to 1/2, 1, 2, 4, 8, 13 or 20), Pathfinder 2e by level (1 to 12), Daggerheart by Tier 1 to 4, other systems any.
- `Roll loot` has a `Loot range` list: rarity for D&D 5e (any, common, uncommon, rare, very rare, legendary), level 1 to 12 for Pathfinder 2e, any otherwise.
- `Name` and `Weather` roll from fixed lists (Weather has 12 lines).
- One button per own table appears next to them.

The result appears as text. `Post to the table` sends it to the chat (up to 500 characters, "Posted."). Encounter and loot draw on the SRD data (D&D 5e, Pathfinder 2e, Daggerheart, Blades, Fate) and on your table's own NPCs. Messages you may see: "Encounter: add some NPCs to the Library first.", "Encounter: nothing fits that range." and "<table> has no lines yet."

### Your own tables

Open `Your own tables`. Each table has `Edit` and `Delete`. To make one, enter a `Table name` (up to 40 characters, like "Tavern rumours") and `Table entries`, one per line (up to 6000 characters). Dice go inside double brackets: `[[1d6]]` rolls inside an entry. Press `Save the table`. You can keep up to 40 tables.

## The encounter builder

The `Encounter builder` is a floating window for the GM. Open it from `GM tools > Tools > More > Encounter builder`. It rates a fight against your party and places the creatures on the board.

![The encounter builder with the party, a creature list and the difficulty meter](img/10-encounter-builder.webp)

1. Build the party. `From the sheets` fills it from your characters. Each member has `takes part`, a name (up to 30 characters) and `Lv` (1 to 20, or 1 to 10 in Daggerheart). `Add a character` adds up to 10. Tick at least one ("Tick at least one character in the party.").
2. Search creatures with `Search creatures to add`. Results include the SRD and your own NPCs (marked "Your NPC"). Each row reads "n ×" with the name, plus `One fewer`, `One more` and remove. A row holds up to 20, with at most 20 rows and 30 creatures in all ("At most 30 creatures in one encounter.").
3. Read the meter (`Difficulty`).
4. Name the encounter (up to 40 characters) and `Save for later` / `Save changes`, or press `New` to start over.

How difficulty is rated:

| System | Rating |
|---|---|
| D&D 5e | SRD 5.2 XP budget: Low, Moderate, High, Beyond high. Choose `Average HP` or `Rolled HP`. |
| Pathfinder 2e | Trivial, Low, Moderate, Severe, Extreme, Beyond extreme. Creatures arrive with the HP their stat block lists. |
| Daggerheart | Battle points: 3 per character plus 2, adjusted by options. Costs: minion 1, social 1, support 1, horde 2, ranged 2, skulk 2, standard 2, leader 3, bruiser 4, solo 5. The result reads "Under budget", "On budget" or "Over budget". Options: "Easier or shorter fight (-1)", "Adversaries deal +1d4 damage (-2)", "Harder or longer fight (+2)". |
| Other systems | No rating. |

### Placing the creatures

Press `Place on the board`. A ghost outline follows the pointer, with a chip "Place N creature(s): click the board" (tap on touch). The chip has a `Spread` slider from 1 to 3 and `Drop here` and `Cancel` buttons. Esc cancels. On touch the finger moves the outline and `Drop here` places it. On phones the chip sits at the top under the reveal bar.

Placing creates hidden NPC sheets and tokens: "N creatures are on the board, hidden from the players." You can undo it. Then use `Reveal` and `Roll initiative` in the builder. If a scene is not yet revealed you may see "Reveal the scene to the players first, then roll initiative." Hidden creatures are left out of initiative ("N hidden creature(s) or group(s) were left out of initiative.").

Saved encounters appear under `Encounters` ("Encounters you save in the builder wait here."). Use the name to open one, the place button to put it on the board and delete (click twice). Saved encounters travel with the table's scenes. An encounter from another system says "That encounter is for <System>."

## See also

- [Dice and rolls](05-dice-and-rolls.md)
- [Map and tokens](03-map-and-tokens.md)
- [Game systems](07-game-systems.md)
- [Compendium and items](08-compendium-and-items.md)
- [Chat, notes and handouts](09-chat-notes-handouts.md)
- [Scenes and campaigns](11-scenes-and-campaigns.md)
- [Keyboard shortcuts](20-keyboard-shortcuts.md)
