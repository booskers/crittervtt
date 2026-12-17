# Compendium and items

This page covers the Library, the open game content (SRD) that ships with Critter VTT, My books, items and gear, classes, spells, features and origins, importing from Foundry VTT and D&D Beyond, the character creator, level-up, and the licence credits.

For sheets in general see [Character sheets](06-character-sheets.md). For what each game system has, see [Game systems](07-game-systems.md).

## The Library

The Library is one window that holds every sheet at the table, your own imported books and the SRD.

- Open it with the bar button `Library` (title "Characters, NPCs, items and classes: link your sheets here"). Close it with `Hide the Library`. It opens on Characters when you have no linked sheet.
- Sources at the top are `This table`, `SRD` and `My books` (shown only if you have books).
- Kind tabs (container "Sheet types") follow the game system: Characters, NPCs, Items, Classes, Spells, Features, Origins, each under the system's own word. A kind the system lacks has no tab.
- Sheets made for another game system are hidden with the note "<n> sheet(s) from other game systems is/are hidden."
- On phones the window fills the page.

<!-- screenshot: the Library window on the Items tab with cards and the New or import menu -->

Each tab starts with a hint. Players see for Characters "Your character. Drag it to the board or the turn order." and for NPCs "NPCs the lobby owner has shared with you." The GM sees "Every player's character. Open one to see or change it, or drag it to the board or the turn order." and "Your NPCs and monsters. Share one to let players open and roll it." Items read "Drag an item onto a character or NPC sheet to give it to them." When the system has an SRD, each hint adds "More in the SRD tab above."

### Who sees and does what

| Action | GM / lobby owner | Player |
|---|---|---|
| See characters | all | own, and ones shared with them |
| See NPCs | all | shared ones only |
| See items, classes, spells, features, origins | all | all |
| Add NPCs, items, classes to the table | yes | no |
| Copy SRD content to the table, import content, party level-up | yes | no |
| Save an embedded item to the Library | yes | no ("Only the lobby owner keeps the Library.") |

### Library cards

A card shows an icon, the name (up to 40 characters), a link button for characters, and a sub-line such as "Played by ...", "Shared with players", "Only you" or "Yours to play". Its buttons are:

- `Open`
- A `Give to...` select on items, or `Add to...` on other kinds. It lists every sheet of the system that can take that kind (characters take items, classes, spells, features and origins; NPCs take items, spells and features). On phones this select is the way to do what dragging does on a computer.
- `To board` and, during a fight, `To turns`
- An assign select (GM): `Played by <name>`
- `Copy` (GM, not for characters)
- `Delete`, which asks "Sure?"

Right-click a card for `Open`, `Put on the board`, `Add to the turn order`, `Export as a file`, `Make a copy` (GM; the card button for the same action is `Copy`) and `Delete` (it asks "Click again to delete"). Cards can be dragged onto sheets, the board and the turn window.

Lists over 60 entries get a search box (placeholder "Search <n>") and show 60 at a time with `Show <n> more`. If nothing matches you see "Nothing matches. Try fewer words." An empty list reads "Nothing here yet." (a player with no character: "Open your sheet from the bar below to create your character.").

### New or import

The menu `New or import` at the bottom of the Library holds:

- `Create a character` (hint "step by step"; Characters tab)
- `A blank character sheet`
- `A new <thing>` (GM, on tabs other than Characters)
- `Import a file or PDF` (hint ".json, .pdf") or `Import a file` (".json")
- `From Foundry or D&D Beyond` (Characters, or NPCs for the GM)
- `Import content...` (GM; hint "books, modules, compendiums")

Players see only the entries that apply to Characters.

### Encounter creatures folder

Sheets made when a placed encounter is put on the board go into a folder `Encounter creatures` on the NPCs tab. It shows "<n> sheets from placed encounters, <n> no longer on the board". `Show` and `Hide` open and close it. The GM's `Remove <n>` button (title "Delete the sheets of encounter creatures that are no longer on the board") deletes the unused ones after a "Sure?". The encounter builder works for D&D 5e, Pathfinder 2e and Daggerheart.

## The SRD tab

The `SRD` tab lets you browse and search the open game content for the table's system. It is disabled with the title "<System> has no open SRD to draw from" for Plain dice, Call of Cthulhu, Powered by the Apocalypse, Vampire, Shadowrun and Savage Worlds. Otherwise its title reads "Open game content for <System>".

The pane opens with "Opening the SRD...". If the data cannot load you see "The SRD could not be loaded. Check your connection and open the tab again." and if a system lacks a kind, "The SRD has no <kind> for <System>."

To use it:
1. Pick the kind tab (items, classes, features, spells, origins, NPCs).
2. Search ("Search <n> <kind>") or narrow with the `Category` select.
3. Click a card name (title "Read it") to read the first 2400 characters.
4. The GM presses `Copy to table` (NPCs: `Add to NPCs`) to add it to the table's Library. The toast reads "<name> is in the table's Library now." Players who try see "Only the lobby owner adds to the Library."

Other actions on an SRD card: `To board`, `To turns`, a `Give to...` or `Add to...` select, and a right-click menu with `Read it`, `Add to your NPCs` or `Copy to the table`, `Put on the board` and `Copy the name`. The card buttons for the same actions are named `Add to NPCs`, `Copy to table` and `To board`. Dragging a card onto a sheet gives it to that sheet; dragging an SRD NPC to the board or the turn window first makes a table NPC (GM only).

The credit line for the system shows under the list with the words "Full credits under Table rules > Credits."

### What ships with the SRD

| System | Items | Classes | Features | Spells | Origins | NPCs |
|---|---|---|---|---|---|---|
| D&D 5e | 599 | 24 | 408 | 319 | 14 | 334 |
| Pathfinder 2e | 564 | 12 | 866 | 537 | 70 | 413 |
| Daggerheart | 346 | 27 | none | 189 (domain cards) | 27 | 129 (adversaries) |
| Blades in the Dark | 56 | 7 | 56 | none | 20 | none |
| Fate | none | none | 54 (stunts) | none | none | none |

Other systems have no SRD tab. Where the content is summarised (Blades special abilities, Fate stunts), the credit says so.

## My books

`My books` holds content you import. It stays in this browser and costs the table nothing. Its title reads "What you imported, kept on this computer". The hint reads "Kept on this computer only, so they cost the table nothing. Give one to a sheet or copy it to the table and just that one is shared."

- Search ("Search your <kind>") and the `Book` select ("All books (n)") narrow the list.
- Importing the same name in the same kind replaces the old entry.
- `Remove a book...` deletes a book from this computer after a confirm ("Remove all of <book>?"). With "All books" selected it asks "Remove every book for this system?" and removes every kind, not only the open tab. The toast reads "Removed <n> entries of <book> from this computer."
- An empty tab reads "Nothing of this kind in your books."
- Because the books live in one browser, switching computers or browsers does not carry them. In practice books exist for D&D 5e, Pathfinder 2e and Daggerheart.

### Move imports to My books

When the GM has 20 or more imported entries on the table, a warning box appears at the top of the Library with `Move <n> to My books`. It copies the entries to this computer and then deletes them from the table, 10 at a time. Progress reads "Copying to this computer..." and "Moving <n> of <n>...". The toast reads "Moved <n> entries to My books on this computer. Players no longer download them." Entries that are on the board or in the turn order stay.

## Items and gear

An item is a sheet of its own. Its title bar has `Item name` and `Quantity` (0 to 9999), plus the fields for the system. Items with a roll show roll buttons. A checkbox `Equipped (worn or held)` carries the hint "Equip it and the sheet's defenses change with it."

The GM creates items in the Library (`A new <thing>`), copies them from the SRD or imports them. Owners of a sheet can edit their own embedded copies.

### Item fields per system

| System | Fields | Roll buttons |
|---|---|---|
| Plain dice | Type, Roll, Bonus, Notes | by roll |
| D&D 5e | Kind (weapon, armor, shield, gear, consumable, magic), `Attacks with` (Str, Dex, Finesse, Int, Wis, Cha), Proficient, Magic bonus, Damage dice and type, Range, Properties; Armor type, Armor class, Strength needed, "Disadvantage on Stealth"; "AC bonus while equipped"; "Saving throw bonus while equipped"; Healing dice | Hit, Dmg, Heal |
| Pathfinder 2e | `Attacks with`, Proficiency, Category, AC bonus, Dex cap, Hardness, "Item bonus (potency rune)", Damage die, "Damage dice" (striking), Agile, Healing dice, Traits | 1st, 2nd, 3rd, Dmg |
| Call of Cthulhu 7e | Skill, "Skill % if not on the sheet", damage, "Add damage bonus (melee)", range, "Attacks per round", Malfunction | skill roll, damage |
| Daggerheart | Kind (weapon, armor, item, consumable), Trait, Range (Melee to Very Far), Damage die d4 to d20, bonus, Physical or Magic, Burden, "Adds to Armor Score while equipped", Armor score, "Base thresholds (major / severe)" (default 7 / 15), "Roll when used", Feature | Attack, Dmg |
| Powered by the Apocalypse | Tags, Harm 2, "Roll +" stat | by stat |
| Blades in the Dark | Load 0 to 3, "Fine (+1 effect)" | none |
| Vampire 5e | Attribute, Skill, "Damage bonus" | pool |
| Shadowrun | Skill, attribute, Damage, AP, Mode | pool |
| Savage Worlds | Skill, damage ("Str+d6"), AP, range | die |
| Fate | Skill, "Bonus when used" | `4dF` |

### Gear changes the sheet

Equipping an item changes the sheet's numbers only in D&D 5e, Pathfinder 2e and Daggerheart. The other eight keep the "Equipped" box, but it does nothing there and no hint says so.

- D&D 5e: AC from armour plus Dex by armour type (light full, medium capped, heavy none), +2 for a shield, magic bonuses, Unarmored Defense for Barbarian (Con) and Monk (Wis), and a saving throw bonus. Warnings appear for "speed −10 ft: needs Str N" and "disadvantage on Stealth".
- Pathfinder 2e: AC is 10 + Dex (capped) + proficiency + item bonus + potency. A shield's value is kept separately.
- Daggerheart: armor score plus bonus, and thresholds equal base plus level.

Numbers update when you equip or unequip, and when the class or level changes.

### The inventory box

The box at the bottom of a sheet lists item rows. When empty it reads "Drag items here from the Library, or from another sheet." Each row has a drag handle, an equip button (a fist; a torch for light sources), the name (opens the item), a quantity, roll buttons and a remove button (x). `Add item` creates "New item". Characters get a money row when the system has currency. Torches, lanterns and candles light the area around the token when equipped.

### Giving items

- Drag an item card onto a sheet, onto an NPC token or from one sheet to another. Moving between sheets removes it from the giver. The GM can move anything; a player only their own.
- Use `Give to...` on a card, which also works on touch devices.
- Dropping armour or a shield on a D&D 5e, Pathfinder 2e or Daggerheart character who wears none equips it. Equipping a second item of the same kind swaps out the first.
- A toast confirms: "<name> added to <sheet>: <gear>". Wrong drops say "<Kind> sheets don't take <kind label>." or "That <label> belongs to <System>."
- On an embedded item card (opened from an inventory), `Save to Library` keeps a copy for the table (toast "Saved to the Library."). Only the GM can do it; players see "Only the lobby owner keeps the Library."

## Classes, spells, features and origins

Each is a document with a `Library` tab and a box on character sheets.

- Classes (Occupation, Playbook, Clan, Archetype in other systems): dropping one on a character applies it, toast "<Class> added to <sheet>." Numbers it changed stay when you remove it (the `Remove` button title reads "Take it off this sheet. Numbers it changed stay as they are."). The box hint reads "Drag a class here from the Library."
  - D&D 5e: hit die, two saves, proficiencies, spell ability; sets class level.
  - Pathfinder 2e: key ability, HP per level, proficiency ranks.
  - Call of Cthulhu: credit rating range 9 to 30.
  - Daggerheart: domains, Evasion 10, HP 6, Hope feature.
  - Powered by the Apocalypse: its features become moves.
  - Blades: experience trigger and special abilities.
  - Vampire: Disciplines, Bane, Compulsion.
  - Shadowrun, Savage Worlds, Fate: role, Edges and Hindrances, suggested aspects and stunts.
- Origins: dropping one fills in those parts of the sheet. The Library hint reads "Drag a <origin label> onto a character sheet to fill in those parts of it." A duplicate shows "X already has Y." D&D 5e has race, subrace and background; Pathfinder 2e ancestry, heritage and background; Daggerheart ancestry and community; Blades heritage, background and vice. Call of Cthulhu, Powered by the Apocalypse and Fate have no origins.
- Spells (Domain cards, Powers, Rituals): shown sorted by level, tagged Cantrip, `Rank n` (Pathfinder), `Level n`, or the domain with `L<level>` (Daggerheart). The button reads `Add <spell word>`.
- Features (Feats, Moves, Stunts, Edges, Qualities, Special abilities, Powers): the button reads `Add <feature word>`.

Spell headers with slot dots and DCs exist for D&D 5e, Pathfinder 2e (no slot tracking) and Daggerheart. See [Game systems](07-game-systems.md).

## Bringing in a character

Library `New or import` > `From Foundry or D&D Beyond`, or the same entry in the sheet menu, opens `Bring in a character`. The GM can also bring in NPCs. A player who imports an NPC gets a character.

1. Press `Choose a .json file`, or paste a D&D Beyond link or its exported JSON into the box (placeholder "Or paste a D&D Beyond link, or the exported JSON").
2. Press `Import`.

The result toast reads "Brought <name> in from <Foundry VTT or D&D Beyond>. Check the numbers on the sheet." The character must match the table's system.

| Source | Systems | What comes across |
|---|---|---|
| Foundry VTT D&D 5e actor | D&D 5e | abilities, saves, skills, HP, AC, speed, class level, hit dice, race, background, alignment, XP, traits, attacks from weapons (up to 20), items by kind (up to 200), spell ability, slots 1 to 9 with spent slots, currency |
| Foundry VTT Pathfinder 2e actor | Pathfinder 2e | level, class, ancestry and heritage, background, ability modifiers, HP, AC, saves, perception, key ability, skill ranks, strikes, weapon and armour proficiency |
| Foundry VTT Daggerheart actor | Daggerheart | traits, level, class, subclass, heritage, HP and Stress slots (1 to 12), Hope (up to 6), Evasion, armor, thresholds, Experiences (up to 12), weapons (up to 12), domain cards, gold |
| D&D Beyond character | D&D 5e | stats with bonuses and overrides, proficiency, saves, skills (expertise counted), HP, AC from worn armour, speed, attacks (up to 20), inventory, spells, feats and racial traits, classes, origins, spell ability, currency |

D&D Beyond is read from the public character link `dndbeyond.com/characters/<id>`. The button shows `Fetching...` while it works. If D&D Beyond refuses, you see "D&D Beyond won't share that character. Make it public, or save its JSON and pick the file."

Other messages:
- "That isn't a Foundry actor, a D&D Beyond character, or a Critter VTT sheet."
- "That text isn't complete JSON. Copy all of it."
- "Paste a D&D Beyond character link, like dndbeyond.com/characters/12345678."
- "That character is for X; this sheet is Y."

The menu entry appears in every system but only converts for the three above. Sheet lists are capped at 120 entries when saved, so very large inventories or spell lists are trimmed. The Foundry import for the Pathfinder 2e and Daggerheart systems is `From Foundry VTT` in the sheet menu.

## Importing content

`Import content...` (GM only, in `New or import`) opens the dialog `Import content`. It reads Foundry packs and similar files, for D&D 5e, Pathfinder 2e and Daggerheart. A non-GM sees "Only the lobby owner adds content to the Library."

1. Choose the system in the `System` select.
2. Press `Choose files` (`.zip`, `.json`, `.db`, `.ldb`, `.log`, `.sst`) or `Choose a folder`. You can also drop files in.
3. Read the preview. Entries are grouped by kind (item, spell, feat, class, origin, npc, char), up to 1500 per group. Untick what you do not want. The counts show how many are "already in the Library".
4. Keep `Skip what the Library already has (same name)` ticked to avoid duplicates.
5. Choose where it goes: `My books, on this computer` (the default, remembered) or `This table's Library`. Characters always go to the table.
6. Press `Add N to the Library`. Entries are written 8 at a time.

If you close the dialog while it runs you see "Still importing: close anyway?". If nothing fits you see "Nothing for X was found in that. Is it the right system?". When it finishes the dialog says "Added to My books" or "Added to the Library".

Pack formats read are `.zip`, LevelDB (`.ldb`, `.sst`, `.log`), NeDB (`.db`) and one document per `.json` file.

A progress overlay appears when a load takes longer than about a third of a second. It shows a bar, a status line and a rotating `Rule tip` for the system. `Show the details` sends it to the background. The import panel shows "Ready to import", a log of up to 800 lines, and the time taken.

### D&D Beyond content through Homebase

The section "From D&D Beyond, through your Homebase" in the same dialog imports items, spells and monsters from your D&D Beyond account. It needs a Homebase and an open lobby, and works for D&D 5e only.

1. Paste your `CobaltSession cookie value` into the password field.
2. Optionally enter a `Campaign id (optional, for shared books)`.
3. Tick `Items`, `Spells` and `Monsters`. Optionally limit monsters with `Only monsters named... (optional)`.
4. Press `Get my content`.

The cookie goes to Homebase, which swaps it for a token that lasts 4 minutes. It is never logged or stored. Spells are fetched per class (14 classes), and monsters 100 per page up to 6000. Monsters from books your account does not own are left out.

## Character creator

Press `Create a character` in the Library, or `Character creator` in a sheet's menu. The dialog is titled "Create a character · <System name>". Anyone can use it for their own sheet.

1. Step through the chips at the top (future steps are disabled until reached). Use `Back` and `Next`.
2. At the last step the review lists the sheet you built.
3. Press `Create the character`. When started from an existing sheet the button reads `Replace the sheet`, with the warning "This replaces everything on <name>."

The toast reads "<name> is ready." and the new sheet opens, linked to your bar if you had none. Escape closes the dialog. Failures read "The creator couldn't start for this system.", "This step couldn't be drawn." or "Something in the choices didn't fit. Go back and check them." The steps for each system are in [Game systems](07-game-systems.md).

## Level-up

The primary button in a character's sheet header is named for the system (`Level up`, `Development phase`, `Improve`, `Advance`, `Spend experience`, `Spend karma`, `Milestone`). Anyone who can edit the sheet can use it. The dialog title reads "<title>: <name>" and the wizard text loads as "Getting the rules for this...".

- A checkbox `Tell the table in the chat` is on by default in a shared table.
- `Apply` writes the sheet, posts "<name>: <title>!" with bullet lines in the chat, and shows a toast of the first three lines.
- `Cancel` or Escape closes it. If the wizard cannot start you see "The level-up guide couldn't start for this sheet."

What each wizard offers is in [Game systems](07-game-systems.md). In short, Vampire 5e and Shadowrun spend a number stored on the sheet (`xp` or `karma`) on a chosen trait; Call of Cthulhu rolls improvement checks for ticked skills.

### Level up the party

The GM opens `Level up the party` from `GM tools`. It lists characters (those in play are ticked) and a `Level up` button. It posts "The party levels up!" and a toast "The party levelled up. The chat says what each player picks." Only D&D 5e, Pathfinder 2e, Daggerheart and Plain dice change anything automatically; players of other systems are told to use their sheet's own button. The table is on [Game systems](07-game-systems.md).

The checkbox `Level the NPCs too (n)` works for Pathfinder 2e (the Elite adjustment) and Plain dice (level +1). For other systems it is disabled with "NPCs: <System> doesn't level creatures".

## Credits and licences

`Credits` is in the footer of the table rules dialog. It lists the sources of the open content in the Library:

- D&D 5e: System Reference Document 5.1 by Wizards of the Coast LLC, under Creative Commons Attribution 4.0, with data prepared by the 5e-bits project. The encounter builder's XP budgets include material from SRD 5.2, under the same licence.
- Pathfinder 2e: Open Game Content from the Pathfinder Core Rulebook, Bestiary and Player Core, under the Open Game License v1.0a and the ORC License. The encounter budgets come from GM Core. Data prepared by the Pf2eTools project. Pathfinder is a trademark of Paizo Inc., and Critter VTT is not published, endorsed or approved by Paizo.
- Daggerheart: the Daggerheart System Reference Document 1.0, (c) Critical Role, LLC, under the Darrington Press Community Gaming (DPCGL) License, with minor changes to format and structure. Critter VTT is not affiliated with Critical Role or Darrington Press.
- Blades in the Dark: by John Harper of One Seven Design, under Creative Commons Attribution 3.0. Special abilities are summarised.
- Fate Core and Fate Accelerated: by Evil Hat Productions, LLC, under Creative Commons Attribution 3.0. Stunts are summarised.

The Open Game License section in Credits does not hold the licence text yet. It shows "The license text still needs to be added here." The Pathfinder credit above points to that full text.

The same dialog credits the icons (game-icons.net, CC BY 3.0), fonts, the 3D dice libraries and the dice sound.

## Limits

- Content import, Foundry NPC conversion and Foundry packs work for D&D 5e, Pathfinder 2e and Daggerheart only.
- Sheets keep up to 120 list entries, so a D&D Beyond import with more inventory or spells than that is cut.
- Fillable PDF import needs an internet connection to load its reader.
- My books belong to one browser on one computer.

## See also

- [Character sheets](06-character-sheets.md)
- [Game systems](07-game-systems.md)
- [Dice and rolls](05-dice-and-rolls.md)
- [Turn order and fights](10-turn-order-and-fights.md)
- [Hosting Homebase](19-hosting-homebase.md)
- [Camp, party and shops](14-camp-party-shops.md)
