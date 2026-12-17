# Game systems

This page is the per-system reference for the 11 systems Critter VTT supports: roll rules, sheet, NPC blocks, level-up, creator, importers and SRD content.

A table plays one system at a time. The owner or a co-owner picks it in the table rules (see [Dice and rolls](05-dice-and-rolls.md)). General sheet handling is on [Character sheets](06-character-sheets.md), and items, classes and importers on [Compendium and items](08-compendium-and-items.md).

## Comparison

| System | Class label | Spells label | Features label | Origins label | Gear changes the sheet | SRD in Library | Level-up button | Creator |
|---|---|---|---|---|---|---|---|---|
| Plain dice (generic) | Class | Spells | Features | Origins | no | no | `Level up` | 2 steps |
| D&D 5e | Class | Spells | Feats & features | Races & backgrounds | yes (AC, saves) | yes | `Level up` | 8 steps |
| Pathfinder 2e | Class | Spells | Feats | Ancestries & backgrounds | yes (AC) | yes | `Level up` | 8 steps |
| Call of Cthulhu 7e | Occupation | Spells | none | none | no | no | `Development phase` | 4 steps |
| Daggerheart | Class | Domain cards | Features | Ancestries & communities | yes (armor score, thresholds) | yes | `Level up` | 7 steps |
| Powered by the Apocalypse | Playbook | none | Moves | none | no | no | `Improve` | 3 steps |
| Blades in the Dark | Playbook | none | Special abilities | Heritage & background | no | yes | `Advance` | 5 steps |
| Vampire 5e | Clan | Rituals | Powers | Predator types | no | no | `Spend experience` | 7 steps |
| Shadowrun | Archetype | Spells | Qualities | Metatypes | no | no | `Spend karma` | 5 steps |
| Savage Worlds | Archetype | Powers | Edges | Ancestries | no | no | `Advance` | 5 steps |
| Fate | Archetype | none | Stunts | none | no | yes (stunts only) | `Milestone` | 3 steps |

A kind with the label "none" has no tab in the Library and no box on the sheet.

### What each importer reaches

| Path | Systems |
|---|---|
| Critter `.json` sheet, export and import | all 11 |
| Fillable PDF to a character | all 11 |
| Foundry VTT actor (character and NPC) | D&D 5e, Pathfinder 2e, Daggerheart |
| D&D Beyond character (link or JSON) | D&D 5e |
| Content importer (zip, LevelDB, NeDB, json packs) | D&D 5e, Pathfinder 2e, Daggerheart |
| D&D Beyond content through Homebase | D&D 5e |

### Party level-up

The GM's `Level up the party` dialog applies changes automatically only for some systems.

| System | Applied for you | Left to the players |
|---|---|---|
| D&D 5e | main class +1, HP gain, proficiency bonus, hit dice, SRD class features | ability score improvement or a feat, a subclass |
| Pathfinder 2e | level +1, HP | boosts, skill increase, feats |
| Daggerheart | thresholds +1, proficiency at tiers 2, 5 and 8 | a new Experience at +2, two advancements, a domain card of your level or lower |
| Plain dice | level +1 | nothing |
| All other systems | nothing | players use their sheet's own button (`Improve`, `Advance` and so on) |

## Plain dice (generic)

The neutral system for any game.

- Roll rules: plain dice expressions only (see [Dice and rolls](05-dice-and-rolls.md)). The `ds` death save works here too.
- Sheet `Character`: a `Stat` and `Mod` list, a `Rolls` list (rolls use `1d20+mod`) and `Notes`.
- NPC block: the same layout as the character.
- Modifiers for the next roll: Advantage, Disadvantage and `Crit ×2` (doubles the dice).
- Level-up: raise one stat by one (or none), write what else changed (it goes into the notes), level +1.
- Creator: `Concept` (name, concept, a class from the Library if any) and `Stats` (names and modifiers; it starts with Strength, Agility and Wits at 0).
- SRD content: none.
- Movement default: squares, one square per unit, diagonals count once.

## D&D 5e

- Roll rules: plain dice, with advantage and disadvantage, and `ds` for death saves. A natural 20 reads "Natural 20 · Back up with 1 HP". A natural 1 counts as two failures, 10 or more is a success, three successes read "Stable" and three failures read "Dead". The count is kept per table.
- Modifiers for the next roll: Advantage, Disadvantage, `Crit ×2` (doubles the dice).
- Critical default: a d20 showing 20 is a critical success and 1 a critical failure.
- Movement default: feet, 5 per square, every diagonal square counts once. The distance ruler compares a token's move to the sheet's speed.
- Sheet `Character sheet`:
  - Six abilities from 1 to 30, proficiency bonus 0 to 10 (default 2), Inspiration, AC, speed, HP maximum, current and temporary.
  - 18 skills with three-state dots (none, proficient, expertise), saves, passive Perception.
  - Initiative sends to the turn order. Hit dice have `Spend`. Death saves have `Death save`.
  - Attacks and spellcasting (`Hit` and `Dmg`), Equipment and coins.
  - The spell header has a `Spellcasting ability` select, the save DC (8 + proficiency + modifier) and attack bonus, slot dots per level, and a `Spell slots per level` detail (levels 1 to 9).
- Gear: equipped armour, shield and magic bonuses change AC (light armour adds full Dex, medium a capped Dex, heavy none; a shield adds 2). Barbarian (Con) and Monk (Wis) get Unarmored Defense. Saving throw bonuses apply. Warnings appear for "speed −10 ft: needs Str N" and "disadvantage on Stealth".
- NPC block: size, type, alignment, Challenge, proficiency bonus, AC, HP, Speed, six abilities with rolls, saves, senses and languages, Skills, Actions (`Hit` and `Dmg`), Traits, reactions, legendary actions.
- Level-up (`Level up`): choose the class (multiclass is allowed). HP is the average (half the hit die rounded down, plus 1, plus Con) or a roll. At ability score improvement levels (4, 8, 12, 16, 19; Fighter 4, 6, 8, 12, 14, 16, 19; Rogue 4, 8, 10, 12, 16, 19) choose "Two abilities +1 each", "One ability +2" or "A feat instead", with scores capped at 20. New SRD class features are added, and the proficiency bonus and hit dice string update.
- Creator (8 steps):
  1. `Race`, with subrace. Half-Elf gets "Two more abilities +1".
  2. `Class`. Level 1 subclass choices are offered for Cleric (`Divine Domain`), Sorcerer (`Sorcerous Origin`) and Warlock (`Otherworldly Patron`).
  3. `Ability scores`: Standard array (15, 14, 13, 12, 10, 8), Point buy (27 points, 8 to 15) or Roll (4d6 drop lowest, with `Roll the scores` and `Roll again`).
  4. `Background`, or `My own background` (a name and two skills).
  5. `Who are you?`: name, alignment, traits, ideals, bonds, flaws.
  6. `Skills`: the class's number, plus Half-Elf Skill Versatility.
  7. `Equipment`: armour, shield, up to 4 weapons, a pack, with an AC badge and warnings.
  8. `Spells`, for Bard, Cleric, Druid, Sorcerer, Warlock and Wizard: cantrips and 1st level, prepared count equal to modifier + 1.
  The result sets HP (hit die + Con), hit dice, speed 30 ft, equips armour, shield and the first two weapons, and sets first-level slots to 2 (1 for Warlock). Higher-level slots are not set.
- Importers: Foundry actors (characters and NPCs), D&D Beyond characters, content importer, D&D Beyond content through Homebase, fillable PDF.
- SRD content (CC-BY 4.0, SRD 5.1): 599 items, 24 classes and subclasses, 408 features and feats, 319 spells, 14 origins (backgrounds, races, subraces), 334 NPCs. SRD 5.2 supplies only the encounter builder's XP budgets.

## Pathfinder 2e

- Roll rules: plain dice. Typing `vs <DC>` gives degrees of success when the rule `degrees of success (Pathfinder 2e)` is on, which is the default for this system. The sheet's `Target DC (optional)` field gives "vs DC" on its rolls.
- Modifiers for the next roll: Fortune, Misfortune, `Crit ×2` (doubles the total).
- Movement default: feet, 5 per square, diagonals alternate 1, 2, 1.
- Sheet `Character sheet`: ability modifiers -5 to 10, level 1 to 20, proficiency ranks U, T, E, M, L (0, 2, 4, 6, 8 plus level), Fortitude, Reflex, Will, Perception, 17 skills, hero points (3), `Dying` (4), `Wounded` (0 to 9), `Recovery check`, Class DC, and Strikes (1st, 2nd and 3rd with multiple attack penalty -5 and -10, or -4 and -8 for agile weapons).
- Spell header: a `Spellcasting attribute` select, a proficiency select, "Spell DC" (10 + attack). There is no slot or focus point tracking.
- Gear: AC is 10 + Dex (capped by the armour) + proficiency + item bonus + potency; a shield's value is kept separately.
- NPC block: creature, level -1 to 25, traits, Target DC, Perception, AC, HP, Speed, saves, Skills, Strikes, Abilities.
- Level-up (`Level up`): HP is the class's HP plus Con. Boosts come at 5, 10, 15 and 20. A skill increase comes at odd levels from 3. Feat slots: Class and Skill on even levels, General at 3, 7, 11, 15 and 19.
- Party level-up can also level NPCs: the checkbox `Level the NPCs too (n)` applies the Elite adjustment (level +1, HP by level, +2 to AC, saves, attacks and damage, and "Elite " added to the name). The damage bonus is added as text, so a string can read like "1d8+3+2".
- Creator (8 steps): `Ancestry` (heritage, boosts, "Use two free boosts instead"), `Background` (one of two boosts and one free, different), `Class` (key attribute), `Attributes` (four free boosts, none above +4), `Skills` (the class number plus Int modifier), `Feats` (an ancestry feat, and a class feat for Fighter, Monk, Ranger and Rogue), `Equipment` (15 gp: armour, a shield "+2 AC when raised", up to 3 weapons), `Spells` (Bard, Cleric, Druid, Sorcerer, Wizard). HP is ancestry HP + class HP + Con. The character starts at level 1 with trained skills at rank 2.
- Importers: Foundry actors, content importer, fillable PDF. D&D Beyond does not apply.
- SRD content (OGL 1.0a and ORC; Pf2eTools data): 564 items, 12 classes, 866 feats, 537 spells, 70 origins (ancestries, heritages, backgrounds), 413 NPCs. Paizo's GM Core supplies the encounter budgets.

## Call of Cthulhu 7e

- Roll rules: `cc<skill>` is a d100 roll under the skill. `cc60b1` and `cc60p1` add one bonus or penalty die (1 or 2). Results: Critical success (1), Extreme (at most a fifth of the skill), Hard (at most half), Regular, Failure, and Fumble (96 or more if the skill is under 50, otherwise 100).
- Modifiers for the next roll: Bonus die and Penalty die (1 or 2); they cancel each other. The sheet's `Next skill roll` select does the same.
- Movement default: yards, one per square, straight-line distance.
- Sheet `Investigator`: eight characteristics shown with half and fifth values, HP, Sanity, Luck (50), MP, damage bonus, Move (8), a `Sanity roll` and `Luck roll`, 45 default skills each with a tick box, a Weapons list, Backstory and Gear.
- Class label: Occupation, with a "Credit rating range" from 9 to 30. There are no Features or Origins boxes and no spell header (spells are a plain list).
- NPC block: six characteristics, HP, Armor, Damage bonus, Sanity loss, Skills, Attacks, Notes.
- Level-up (`Development phase`): tick the skills you used on the sheet. The wizard rolls 1d100 for each. If the roll is over the skill or is 96 or more, the skill gains 1d10. Each roll goes to the chat, and the ticks are cleared. With nothing ticked you see "No skills are ticked. Tick a skill on the sheet..." and "Nothing to improve".
- Creator (4 steps): `Characteristics` (STR, CON, DEX, APP, POW as 3d6 × 5; SIZ, INT, EDU as (2d6+6) × 5; Luck 3d6 × 5; `Roll them` and `Roll again`; age 15 to 90), `Occupation` (from the Library or your own; points are EDU × 4 or EDU × 2 plus another characteristic × 2; up to 99 per skill), `Personal interests` (INT × 2) and `Details` (name, backstory). It derives HP, MP, Sanity and Move. Age adjustments are not applied; the creator tells you to adjust by the rulebook.
- Importers: fillable PDF and `.json` only.
- SRD content: none.

## Daggerheart

- Roll rules: `dh+2` rolls a Hope d12 and a Fear d12. Doubles are a Critical success. The result reads "With Hope" or "With Fear", or "Success with Hope", "Failure with Fear" and so on with `vs`. `dha` adds a d6 and `dhd` subtracts a d6.
- Modifiers for the next roll: Advantage (+d6), Disadvantage (-d6), `Crit damage`.
- The window bar shows a `Fear N` pill in place of `Trackers`.
- Movement default: Daggerheart ranges. Distances read as Melee, Very close, Close, Far or Very far, with the number of squares.
- Sheet `Character sheet`: six traits from -5 to 6, Evasion (10), armor and armor slots, thresholds Minor 1, Major 7, Severe 13, HP slots (1 to 12, default 6), Stress 6, Hope 6, level 1 to 10. Weapons list (trait, range, damage), Experiences (+2 with a trait), Inventory, Features and domain cards. The spell header has a `Spellcast trait` select.
- Gear: equipped armour adds to the armor score, and thresholds are base plus level.
- Cards: domain cards have Domain, Level, Recall cost and Type (Spell, Ability, Grimoire).
- NPC block (Adversary): tier 1 to 4, type, Difficulty 12, thresholds, HP slots (1 to 20, default 5), Stress 3, attack modifier, weapon, Experiences, Features.
- Level-up (`Level up`): thresholds +1. At tiers 2, 5 and 8 you gain a new Experience at +2 and +1 Proficiency. Choose two advancements. Marked traits are tracked.
- Creator (7 steps): `Class` (with subclass), `Heritage` (ancestry and community), `Traits` (+2, +1, +1, +0, +0, -1, each once), `Equipment` (tier 1 weapons and armour, a minor potion, torch, rope, supplies, a handful of gold), `Experiences` (two, at +2), `Domain cards` (two level-1 cards from the class's domains) and `Details` (name, pronouns, background). Evasion is class + armour + ancestry.
- Importers: Foundry actors (characters and adversaries), content importer, fillable PDF.
- SRD content (DPCGL): 346 items, 27 classes, 189 domain cards, 27 origins, 129 adversaries. There is no features tab.

## Powered by the Apocalypse

- Roll rules: `pbta+1` rolls 2d6 plus the number. 10 or more is a "Strong hit", 7 to 9 a "Weak hit", 6 or less a "Miss".
- Modifiers for the next roll: Advantage (3d6 keep 2), Disadvantage, and a forward of +1, +2, -1 or -2.
- Movement default: squares, straight-line.
- Sheet `Playbook`: stats Cool, Hard, Hot, Sharp, Weird (-3 to 4) each with a highlight box, a Harm clock (6), Stabilized, Experience (5), Improvements, a Moves list, an Hx list, Gear and barter.
- Class label: Playbook (its features become moves). There are no Spells or Origins.
- NPC block (Threat): kind, impulse, harm dealt (2), armor, tags, a harm taken clock, moves.
- Level-up (`Improve`): +1 to a stat (up to +3) or a new move. Experience is cleared.
- Creator (3 steps): `Playbook` (from the Library or a free name), `Stats` (pick a line: `2 1 1 0 -1`, `2 1 0 0 0`, `1 1 1 0 -1`, `2 2 0 -1 -1`, and assign it) and `Details` (name, look). The creator offers -1 to 3, the sheet allows -3 to 4.
- Importers: fillable PDF and `.json`. SRD content: none.

## Blades in the Dark

- Roll rules: `fitd3` rolls a pool of three d6. Two or more sixes are a "Critical success", a 6 is a "Full success", 4 or 5 a "Partial success", otherwise "Bad outcome". With zero dice, two dice are rolled and the lower counts.
- Modifiers for the next roll: +1d or +2d.
- Sheet `Scoundrel`: alias, crew, playbook, heritage, background, vice, Stress 9, 8 trauma boxes, harm at three levels, Armor, Heavy and Special, Coin (4 boxes), Stash 0 to 40, three attributes with the 12 actions (0 to 4 dots) and experience tracks of 6. A `Before you roll` box offers Push yourself (+1d, 2 stress), Assist from a teammate (+1d) and Devil's bargain (+1d). Playbook advancement has 8 boxes.
- Class label: Playbook (experience trigger and special abilities). Features are Special abilities, origins are Heritage and background. There are no Spells.
- Items: load 0 to 3 and "Fine (+1 effect)". Items have no rolls.
- NPC block (faction): tier or quality 0 to 6, `Fortune roll (quality)`, clock.
- Level-up (`Advance`): `Playbook advance` (a new special ability, from your playbook or another as a veteran, needs the playbook track at 8) or an attribute advance for Insight, Prowess or Resolve (+1 dot in one of its actions, up to 4, needs that attribute's track at 6). A track that is not full is allowed with a note to check with the GM. The used track is cleared.
- Creator (5 steps): `Playbook`, `Heritage` (heritage, background, vice), `Action dots` (the playbook start plus four more, none above 2), `Special ability` and `Details` (name, alias, look). Coin starts at 2 and stash at 0.
- Importers: fillable PDF and `.json`.
- SRD content (CC-BY 3.0): 56 items, 7 classes (playbooks), 56 special abilities (summarised), 20 origins. No spells, no NPCs.

## Vampire 5e

- Roll rules: `v5:7h2` rolls a pool of 7 dice with 2 hunger dice (pool 1 to 30). A 6 or more succeeds, a pair of 10s adds 2 successes. Results: "Bestial failure", "Messy critical", "Critical". It supports `vs`.
- Modifiers for the next roll: +1 to +3 dice.
- Movement default: metres, one per square, straight-line.
- Sheet `Character sheet`: 9 attributes, 27 skills, Health, Willpower, Hunger (5), Humanity (10), Blood potency (0 to 10). Click an attribute and a skill to build a pool, set `Bonus dice` (-10 to 10) and `Difficulty` (0 to 15), then `Roll the pool`. Also a Willpower roll, `Rouse check` (1d10, 6 or more), Disciplines, Advantages and flaws.
- Class label: Clan. Features are Powers, spells are Rituals, origins are Predator types (these use the generic card fields).
- NPC block: role, Difficulty, `initv` Initiative, Health, dice pools.
- Level-up (`Spend experience`): the wizard spends the sheet's `xp` number. A new dot costs the new rating × 5 for an attribute and × 3 for a skill, up to rating 5. Each option shows "name: now → now+1 (cost xp)" and "(not enough)" when you cannot pay. If the sheet has no experience written, it reminds you to write it first. Disciplines and other traits are not bought here. Results read "Not enough experience: X costs N" or "Nothing bought".
- Creator (7 steps): `Clan`, `Attributes` (one 4, three 3, four 2, one 1), `Skills` (Jack of all trades, Balanced or Specialist distributions), `Disciplines` (two dots and one dot; Caitiff pick any; Thin-blood gets alchemy), `Predator type`, `Generation` (Childer, Neonate or Ancilla, which set blood potency) and `Details` (name, concept, sire). Humanity starts at 7, Health at Stamina + 3, Willpower at Composure + Resolve. Disciplines are written as text.
- Importers: fillable PDF and `.json`. SRD content: none.

## Shadowrun

- Roll rules: `sr12` rolls 12 dice, 5 or 6 is a hit. A glitch happens when more than half the dice show a 1 ("Glitch", or "Critical glitch" with no hits). `sr12e` makes sixes explode (pool 1 to 40).
- Modifiers for the next roll: `Edge` (sixes explode), +1 to +4 dice.
- Movement default: metres, one per square, straight-line.
- Sheet `Runner sheet`: 10 attributes (Essence 0 to 6), Composure, Judge intentions, Memory, Limits, Karma and Nuyen. Initiative is "REA+INT + 1d6" and goes to the turn order. Edge dots, `Push the limit with Edge` (spends 1 Edge, sixes explode), Physical (8 + Body/2) and Stun (8 + Willpower/2) condition monitors with a wound modifier of -1 per 3 boxes, Active skills, Weapons, Qualities, Gear.
- Class label: Archetype (Role). Features are Qualities, spells are Spells, origins are Metatypes (these use the generic card fields).
- Items: skill, attribute, Damage, AP, Mode.
- NPC block: role, Professional rating 0 to 6, 8 attributes, Initiative, Condition, dice pools, Gear.
- Level-up (`Spend karma`): the wizard spends the sheet's `karma` number. A new rating costs the new rating × 5 for an attribute (Body, Agility, Reaction, Strength, Willpower, Logic, Intuition, Charisma, Edge, Magic or Resonance, up to rating 12) and the new rating × 2 for a skill (up to rating 13). Each option shows its cost and "(not enough)". Qualities and specialisations are not bought here.
- Creator (5 steps): `Priorities` (A to E once each across Metatype, Attributes, Magic or Resonance, Skills and Resources), `Metatype` (Human, Elf, Dwarf, Ork, Troll, with special points by priority), `Attributes` (24, 20, 16, 14 or 12 points, one at maximum, and Edge), `Skills` (46, 36, 28, 22 or 18 points, up to rating 6) and `Details` (street name, role). Nuyen follows the Resources priority, from 450000 down to 6000. The creator makes attributes and skills only: no qualities, gear or contacts.
- Importers: fillable PDF and `.json`. SRD content: none.

## Savage Worlds

- Roll rules: `sw8+1` rolls the trait die (d4 to d12) plus a Wild d6, both exploding. The target is 4, or a `vs` number. Each 4 over is a raise. If both first dice are 1 the result is a "Critical failure".
- Modifiers for the next roll: a situational modifier (+2, +4, -2, -4) and `Raise +d6`.
- Movement default: inches (1 inch is 2 yards), every diagonal square counts once. The distance ruler reads the sheet's Pace.
- Sheet `Character sheet`: five attributes d4 to d12, Rank (Novice to Legendary), Advances 0 to 40, Pace 6, Parry, Toughness, Fighting die, wounds (3), fatigue (2), bennies (5), and lists of Skills, Weapons, Edges, Hindrances and Gear.
- Class label: Archetype (Edges and Hindrances). Features are Edges, spells are Powers, origins are Ancestries (these use the generic card fields).
- Items: skill, damage such as `Str+d6`, AP, range.
- NPC block: `Extra (no Wild Die)`, Pace, Parry, Toughness, five attributes, Skills, Attacks, Special abilities. An Extra rolls without the Wild Die.
- Level-up (`Advance`): advances +1, and the rank follows the advance count. Choose one of: a new Edge, two skills up a die (skills at or below their attribute), one skill up a die (a skill above its attribute), a new skill at d4, or an attribute up a die (maximum d12).
- Creator (5 steps): `Concept` (name, concept, ancestry), `Hindrances` (up to 4 points, which buy attribute steps at 2 each, an Edge, or skill points at 1 each), `Attributes` (5 steps from d4), `Skills` (12 points: 1 point per step up to the linked attribute, 2 above) and `Edges` (one free for humans). The character starts at Novice with 3 bennies, Pace 6 and "$500".
- Importers: fillable PDF and `.json`. SRD content: none.

## Fate

- Roll rules: `4dF+2` rolls four Fate dice plus a number. Results use the ladder from Legendary (8) down to Terrible (-2). With `vs` (or the sheet's `Opposition (optional)`, -4 to 12): "Fail by N", "Tie", "Success (N shifts)", "Succeed with style (N shifts)".
- Modifiers for the next roll: `Invoke +2`, `+4` or `+6`.
- Movement default: squares, straight-line.
- Sheet `Character sheet`: aspects (High concept, Trouble, 3 Aspects), the skill pyramid (Great +4 × 1, Good +3 × 2, Fair +2 × 3, Average +1 × 4), Physical and Mental stress, Consequences (Mild 2, Moderate 4, Severe 6), Refresh 3, Fate points (up to 10) and Stunts.
- Class label: Archetype (suggested aspects and stunts). Features are Stunts. There are no Spells or Origins.
- Items: Skill and "Bonus when used".
- NPC block: Opposition, aspects, skills, Stress 3, consequences, stunts.
- Level-up (`Milestone`): `Minor` (rename an aspect, swap two skills, or change a stunt), `Significant` (also one skill up a step; a new skill starts at Average +1), `Major` (also +1 refresh, or a new stunt instead).
- Creator (3 steps): `Aspects` (name, high concept, trouble, three aspects), `Skills` (the pyramid with 1, 2, 3 and 4 skills) and `Stunts` (three). Refresh is 3, fate points start at 3, and stress boxes follow Physique and Will.
- Importers: fillable PDF and `.json`.
- SRD content (CC-BY 3.0): 54 stunts (summarised), nothing else.

## Where a system's own wording differs from its generic card

Only some kinds have system-specific card fields. Features have their own fields in Plain dice, Pathfinder 2e and Fate. Spells have their own fields in Plain dice, D&D 5e, Pathfinder 2e and Daggerheart. Origins have their own fields in Plain dice, D&D 5e, Pathfinder 2e, Daggerheart and Blades. Every other combination uses the generic card, with the system's label on the box and button.

## See also

- [Dice and rolls](05-dice-and-rolls.md)
- [Character sheets](06-character-sheets.md)
- [Compendium and items](08-compendium-and-items.md)
- [Turn order and fights](10-turn-order-and-fights.md)
- [Look and accessibility](16-look-and-accessibility.md)
