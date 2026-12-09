# Critter VTT: table features 1–7 and the camp

Decided in a grilling session on 2026-12-05. Work one item at a time; tick it off when it is built **and** checked
(targeted CDP checks on the local Homebase at desktop and 375×812, plus `npm test`; no full UI sweeps).
Nearly everything lives in `crittervtt/crittervtt.html`; shared state goes through the existing lobby docs
(`stateWrite`, `putShape`, `persistEnt`), so Homebase (`worker.js`, `server.mjs`) needs no protocol change.
After each feature: deploy, republish the artifact, push (see the release routine).

Systems: features 1, 3, 4, 5, 7 work for all 11 systems; 2 for systems with health (each in its own terms);
6 for D&D 5e, PF2e and Daggerheart.

Build order (dependencies first): 2 → 1 → 3 → 4 → 5 → 6 → 7 → camp.

---

## 2. Targets and applying damage
- [x] Targets: long-press a token → "Target"; `T` over a token on desktop; ring in the targeter's seat colour, visible to all (presence-free: a small lobby doc per person, cleared on leave)
- [x] A roll carries the roller's current targets; the chat card lists them with −N, ½, ×2 and "Heal instead", "Apply to all"
- [x] Drag a result from chat onto a token as the no-target route
- [x] Permissions: GM applies to NPCs; GM or owner to characters; lobby setting "Players apply their own damage to monsters" (off)
- [x] Player's card shows "waiting for the GM"; GM gets a badge
- [x] Resistance / vulnerability / immunity read from the NPC sheet by damage type; shown on the card
- [x] Per system: 5e/PF2e/generic temp HP first, 0 HP → Unconscious (5e death saves, PF2e Dying 1); CoC major wound suggestion; Daggerheart thresholds → 1/2/3 marks; V5 superficial (halved) / aggravated choice; Shadowrun physical/stun (+ soak roll button); Savage Worlds Toughness → Shaken / wounds per raise (+ soak button)
- [x] Concentration: damage to a concentrating creature offers the save (5e DC max(10, half), PF2e n/a)
- [x] Undo for 10 s after applying (reuse scene undo where possible)

## 1. Condition durations and turn reminders
- [x] Durations on sheet conditions (`ent.data.conds` → value + duration meta) and on bare tokens (`shape.cond`)
- [x] Kinds: until removed (default), N rounds, until end of <creature>'s next turn, save ends (ability + DC); turn-less systems (PbtA, Blades…) only show "until removed" and "N rounds"
- [x] Count down at the end of the affected creature's turn (hook into `advanceTurn`); remove at 0 with a chat line
- [x] Repeating effect on a condition: roll + start/end of turn + damage / healing / plain roll
- [x] Turn-start/turn-end reminder panel for whoever plays the creature (GM for NPCs, GM can press any button); Roll / Save buttons; damage goes through feature 2
- [x] Small icon + count next to the creature in the turn order for everyone else
- [x] Mockup approved: picker with four duration tiles; reminder card with coloured rows

## 3. Elevation
- [x] `shape.elev` in the table's distance unit, grid steps; Alt+wheel and PgUp/PgDn on desktop; −/+ in the long-press menu on phones
- [x] Badge "↑ 30" / "↓ 10" on the token's edge
- [x] Flying: token drawn lifted (up to ⅓ square) and slightly larger, with a soft shadow on its true square; both scale with height
- [x] Below: drawn smaller, faded, dashed rim
- [x] Reduce motion: no lift; shadow + badge only
- [x] Grab by the drawn token or its shadow; the shadow square is the true position
- [x] Ruler and turn-reminder range count height with the table's diagonal rule (the reminder card shows durations, not ranges — height counts only in the measure tools; a drag stays on its own height, so the move ruler is flat)
- [x] Not in scope: templates, auras, lighting, walls ignore elevation

## 4. Follow the leader
- [x] Long-press → "Follow…" → pick a leader; players for their own tokens, GM for any / several ("Party follows …")
- [x] Followers walk the leader's recorded path in marching order (respecting walls/doors)
- [x] Marching order list in the leader's menu, drag to reorder
- [x] Moving your own token ends following; chain icon on followers; dotted line while dragging
- [x] Paused while the turn order runs
- [x] Followers stop one square apart behind the leader along its path, in marching order; no chains (picking a follower as leader joins that root leader's march)
- Accepted limits: a follower whose owner is offline is not replayed until they return; walks queued while the turn order runs (FOLQ) are lost on reload

## 5. Universal VTT map import
- [x] Drop `.dd2vtt` / `.uvtt` / `.df2vtt` on the board, or "Import map" in the scene menu; always a new scene
- [x] Picture via the existing background pipeline (size limits, sharing)
- [x] Grid size and offset from the file
- [x] Walls; portals → closed doors; windows → walls that pass light and vision
- [x] Lights → Critter light kinds with radius and colour
- [x] Preview: name, size in squares, counts of walls/doors/lights, tick boxes to skip lights or walls
- [x] Check: new scenes start fully fogged (verify current behaviour) — plain new scenes start unfogged; imported maps turn fog on (see questions.md)

## 6. Encounter builder (5e, PF2e, Daggerheart)
- [ ] Party from the seated characters' sheets, editable
- [ ] 5e: 2024 XP budget (Low / Moderate / High) — first verify it is in SRD 5.2 under CC-BY; otherwise 2014 thresholds
- [ ] PF2e: XP budget Trivial → Extreme, adjusted for party size
- [ ] Daggerheart: battle points (3 × PCs + 2) with its adversary-type adjustments
- [ ] Monsters: SRD npc files + the table's own NPC sheets with a level/CR
- [ ] Difficulty bar; mockup approved
- [ ] Place on map: ghost cluster on the pointer, wheel/slider to spread, click to drop; arrive hidden; "Reveal" chip
- [ ] Numbered names, rolled or average HP, group initiative via `groupInitiative`
- [ ] Save for later in the campaign; listed in the scene menu

## 7. Shops, party purse and loot split
- [ ] GM opens/closes a shop window for the table; stock unlimited or per item; markup/discount per shop
- [ ] Buy: instant, coins off the sheet, item on via `applyGear`/`dropOnSheet`; chat line for the GM with Undo
- [ ] Sell: drag from the sheet onto the shop; GM sets % (default 50) or turns selling off
- [ ] Money per system: 5e/PF2e cp/sp/gp/pp with change-making; Daggerheart handfuls/bags/chests; CoC/V5/SR/generic one number with its name; Blades Coin (+stash); PbtA/Savage/Fate one GM-named number or shops off
- [ ] Party purse: a shared pot on the table
- [ ] Loot card: coins split evenly, remainder to the purse; items claimed by players, unclaimed stay in the purse

## Camp (workshop in progress)
- Look (12-05, replaces the round campfire diorama): a side-on paper stage. Flat picture layers (backdrop, far, middle, stage, front) facing the viewer, rendered in three.js for real parallax, firelight and shadows; the view only shifts a little; no circular arrangement and no 3D models
- Arrangement (mockup shown 12-05): characters walk on in seat order and spread evenly; players drag only their own, inside the stage band; GM moves anyone and the props; joiners slide in from the side, leavers fade
- Sets: backdrop + pieces (picture, x, depth, height, size, flip), saved in the campaign; GM edits via Camp → Edit set with a drawer (starter pack, upload, draw); drag to place, handle to size, wheel / two-finger for depth snapping gently to backdrop/far/middle/stage/front; starter sets Forest camp, Tavern, Road, Dungeon
- Depth of field: per-set focus (stage by default) + one strength slider; blur grows with distance from focus both ways; per-piece Auto / Always sharp / own amount; textures pre-blurred into cached levels (no post effect); dragged piece shows sharp
- Light: set mood Night / Dusk / Day / Indoors / Storm (ambient, fog, back rim key); light pieces (campfire, lantern, torch, candle, window) with colour, reach, flicker; GM can also place bare lights: point, spot (cone + aim), rectangle (soft panel, e.g. window glow; MeshStandardMaterial + RectAreaLight, no shadows); one shadow-casting light (brightest point/spot near the stage); silhouette normal maps always on, subtle; Storm lightning off under reduce motion
- Tint: per set a colour + strength, with brightness and saturation, as one cheap final colour pass over the whole stage; each mood brings a default (Night cool blue, Dusk amber…), quick presets (Sepia, Blood moon, Dream, Faded); GM changes fade over ~1 s
- Character pictures: Camp picture on the sheet (full art) → portrait cut to its outline → token on a stand; Upload / Draw / Use portrait; cut-out step (transparent PNG as is; magic wand, eraser, restore brush, Undo; optional on-device background-removal model, MIT/Apache, ~40–80 MB, downloaded once); place-and-zoom fit sets feet line and height; player for own, GM for anyone
- Getting there: camp is a scene kind; GM "Go to camp" fades everyone over (~1 s), "Back to the map" returns untouched; players can't open it alone; chat, dice (land on the stage floor), sheets, handouts, music stay; turn order, map tools, fog, ruler hidden
- Many camps per campaign; GM switches camp → camp with a crossfade (characters walk on again); a map scene can name its camp so "Go to camp" opens the matching one (arrow to pick another); unlinked → last camp used
- First version: chat speech bubbles over characters (whispers stay private); poses Idle / Sit / Sleep / Cheer / Wave as gentle card animations (still pose + icon under reduce motion); GM drags NPC sheets on as visitors; GM Rest menu (short/long in the system's terms, each player confirms recovery). Later: shop/loot in camp (after feature 7), cooking/watch/crafting
- Full character art on a base; round token on a stand as fallback
- Normal maps from the cut-out's silhouette (rounded edge) + faint detail; flickering fire light, one soft shadow
- Background removal: transparent PNGs as is; magic wand + brush; optional on-demand AI model with an MIT/Apache licence (not @imgly — AGPL; not RMBG — non-commercial)
- Phones and sync: quality Auto (Full on desktop: 1024 shadow, DPR ≤ 2, 4 blur levels; Light on phones or < ~40 fps for a few seconds: no shadows, DPR 1, 2 blur levels, fewer flickering lights) with a Camp quality setting (Auto / Full / Light); pictures shrunk on upload (characters ≤ 1024 px, backdrops ≤ 2048 px) and shared like map pictures; set stored with the campaign; each person's position and pose in their own lobby doc (end positions only, never per frame); bubbles from chat; no new download except the optional removal model
- The round campfire prototype in `prototypes/camp/` is superseded by the side-on stage; rebuild it as the first build step

### Camp build steps
- [ ] Stage renderer: layers, side-on camera with small parallax, moods, tint pass, DoF texture levels, quality tiers (rebuild the prototype first, then move into the page)
- [ ] Sets: data model, starter pack and starter sets, Edit set drawer (pack / upload / draw), placing, sizing, depth snapping, lights (point / spot / rectangle)
- [ ] Characters: Camp picture on the sheet, fallbacks, cut-out step (wand, brushes, optional model — check licence), fitting
- [ ] Camp scenes: Go to camp / Back to the map, several camps, link camp to map scene, crossfade
- [ ] Arrangement and sync: walk-on in seat order, player drag in the stage band, GM moves anything, per-person docs
- [ ] First-version actions: speech bubbles, poses, NPC visitors, Rest menu
