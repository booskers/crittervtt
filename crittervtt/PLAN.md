# Critter VTT: table features 1–9 and the camp

Decided in a grilling session on 2026-12-05. Work one item at a time; tick it off when it is built **and** checked
(targeted CDP checks on the local Homebase at desktop and 375×812, plus `npm test`; no full UI sweeps).
Nearly everything lives in `crittervtt/crittervtt.html`; shared state goes through the existing lobby docs
(`stateWrite`, `putShape`, `persistEnt`), so Homebase (`worker.js`, `server.mjs`) needs no protocol change.
After each feature: deploy, republish the artifact, push (see the release routine).

Systems: features 1, 3, 4, 5, 7, 8 work for all 11 systems; 2 for systems with health (each in its own terms);
6 for D&D 5e, PF2e and Daggerheart.

Build order (dependencies first): 2 → 1 → 3 → 4 → 5 → 6 → 7 → 8 (cards: 8a → 8b → 8c) → camp → 9 (objects: 9a → 9b → 9c).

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
- [x] Party from the seated characters' sheets, editable
- [x] 5e: 2024 XP budget (Low / Moderate / High) — first verify it is in SRD 5.2 under CC-BY; otherwise 2014 thresholds
- [x] PF2e: XP budget Trivial → Extreme, adjusted for party size
- [x] Daggerheart: battle points (3 × PCs + 2) with its adversary-type adjustments
- [x] Monsters: SRD npc files + the table's own NPC sheets with a level/CR
- [ ] Difficulty bar; mockup approved (built; waits for the owner's approval in questions.md)
- [x] Place on map: ghost cluster on the pointer, wheel/slider to spread, click to drop; arrive hidden; "Reveal" chip
- [x] Numbered names, rolled or average HP, group initiative via `groupInitiative`
- [x] Save for later in the campaign; listed in the scene menu

## 7. Shops, party purse and loot split
- [x] GM opens/closes a shop window for the table; stock unlimited or per item; markup/discount per shop
- [x] Buy: instant, coins off the sheet, item on via `applyGear`/`dropOnSheet`; chat line for the GM with Undo
- [x] Sell: drag from the sheet onto the shop; GM sets % (default 50) or turns selling off
- [x] Money per system: 5e/PF2e cp/sp/gp/pp with change-making; Daggerheart handfuls/bags/chests; CoC/V5/SR/generic one number with its name; Blades Coin (+stash); PbtA/Savage/Fate one GM-named number or shops off (live-checked with two browsers: Blades and Daggerheart, buy/sell/undo/loot/claim races, phone 375×812; the one-number systems share the Blades path)
- [x] Party purse: a shared pot on the table
- [x] Loot card: coins split evenly, remainder to the purse; items claimed by players, unclaimed stay in the purse

## 8. Cards
Decided in a grilling session on 2026-12-09. One generic card engine for all 11 systems, no per-game rules.
Model: a **design** (template: card list, back, size) → **piles** (live copies on a table, each with an owner:
table, a person, or the GM) → zones: draw pile, discard, hands, cards on the board.
- Secrecy is casual: every pile is a lobby doc `lobbies/<CODE>/cards/<pileId>` = `{design, owner, order:[cardIds], …}`;
  the client hides others' hands and deck order (devtools can peek; say so in a short note in the deck settings)
- One writer per pile: personal piles → the owner's client; shared piles → the GM's client (no GM online → the
  lobby owner's; neither → read-only, "waiting for the GM"); players send draw/play requests over the existing `emit` room
- No card actions (dice, conditions, damage) in v1; no hand limits, turn structure or win conditions
- Savage Worlds initiative keeps `TRN.deck` and its logic untouched; only its cards are drawn with the engine's 52 faces

### 8a. Engine and play
- [x] Pile docs + single-writer request path (GM / owner fallback, read-only when neither is online)
- [ ] Played cards are board shapes: `kind: 'card'` via `putShape` with `{design, card, faceUp, owner}`; drag, rotate (tap), layers, scene, undo
- [ ] Card tray: desktop bottom fan (hand) + small stacks for deck/discard; phone collapsed strip → swipeable sheet (like the dice panel); layout direction OK'd from a rough sketch (2026-12-09: board cards, shared pile, count badges, tray with deck tabs, phone strip); final approval on the built version with critter-design tokens
- [ ] Built-in designs: standard 52 + 2 jokers, 78-card tarot — our own simple faces (pips + design-system icons), no borrowed art
- [x] Requests carry an id (a retry never applies twice); no answer in ~5 s → the card snaps back with "GM didn't answer"; lobby owner takes over as writer
- [x] A card move writes the pile doc and the card shape in one batch; scene undo restores both together (no duplicates); Rewind restores piles + shapes together
- [ ] Face-down board cards: only the owner or GM may flip or peek; everyone else sees the back
- [ ] Several decks per table: named piles, tray tabs per deck
- [ ] Leaving or removed players: their piles stay, keyed by player id (`meId()`, never `S.uid`); GM gets "Return to deck"
- [ ] Solo browser mode (no lobby) works through the `persistEnt` solo store; own client writes every pile
- [ ] Accessibility: keyboard hand (arrows, Enter to play), screen-reader names ("Queen of hearts, face up"), four-colour suit option, shuffle/deal animations respect reduce motion
- [x] Check: two clients draw from one shared pile at the same moment → no duplicate; GM goes offline → owner fallback / read-only; tray at 375×812
- [ ] Deck actions: shuffle, draw N, deal N to people, peek top N (owner/GM), put back top/bottom, reset (gather + reshuffle), search (owner/GM, logged)
- [ ] Hand actions: play to board face-up/down, discard, give to a person, reveal to all / one person, sort
- [ ] Board card actions: flip, rotate 90°, move, return to hand, discard, back onto deck (top / bottom / shuffled in)
- [ ] Discard: anyone looks through; owner/GM takes a card back; reshuffle into the deck
- [x] Permissions: GM may act on any pile; players on their own piles and on shared piles when "Players draw freely" is on (per shared pile, default on)
- [ ] Chat card lines: draws, deals, plays and reveals (card face inline, click to enlarge), searches, peeks, gives, discards from hand, resets; not sorting, board moves/rotations or private flips
- [ ] Savage Worlds initiative shows its dealt cards with the 52 faces (turn order + small reveal)
- [ ] Card shapes ignore walls, lights, elevation, follow and targeting, and stay out of the keyboard token list; fog hides them like drawings
- [ ] Deleting a scene sends its board cards to their pile's discard
- [ ] Board card size: default 2.5 squares wide × 3.5 tall (card ratio), scales with the grid; resize handle from 1 to 6 squares wide
- [ ] Hand → board drag: fixed screen size in the hand (~90 px desktop, ~64 px phone); over the map it grows smoothly to its real board size at the current zoom; back over the tray it shrinks, dropping there cancels; reduce motion → instant switch
- [ ] Look: flat 2D, design system elevation (rounded card, soft shadow; held/dragged card lifts like a flying token); face-down shows the deck back; tapped = 90°; eye icon on a face-down card only you can see
- [ ] Counts: fan-of-backs badge "5" next to each person in the player list; also on their token's edge while cards are in play on that scene (GM can turn it off); click → which decks, never which cards
- [ ] Piles: flat with faked depth — deck = top back + 1–4 offset edges by count + count chip; empty = dashed slot; discard = top face-up, slightly rotated, earlier edges peeking; short riffle on shuffle (off with reduce motion); shared piles can sit on the board as one object (deck + discard), personal piles stay in the tray; no 3D (board is 2D canvas, three.js stays Camp-only)
- [ ] Big hands: fan overlaps tighter past ~10 cards, hover/tap enlarges; past ~20 the hand scrolls sideways; phone sheet shows two rows
- [ ] GM "Clear cards": all board cards on the current scene go back to their discards in one undoable step
- [x] Fair shuffle: Fisher–Yates with `crypto.getRandomValues`, run by the pile's writer
- [x] Dev-build invariant: cards across a design's piles + board cards = deck size; warn on mismatch
- [ ] Piles and board cards save with the table; in a campaign a player's hand carries to the next session; temporary lobbies discard everything
- [ ] Card drags behave like token drags: only the final position is written; live movement at the ~8/s cursor rate, only when someone else is present
- [ ] Discoverability: one hands-on tour step, help/command-list entry, CHANGELOG line, website feature line

### 8b. Deck designer and library
- [x] Frame templates: per card title, optional picture, short markdown text, corner value, suit/category, copies ×N, optional back override
- [ ] Per deck: name, back (picture or colour + icon pattern), size preset (poker / tarot / mini / square), frame accent (AA contrast check), description; mockup approved first
- [x] Fast entry: paste/import CSV (title, text, value, suit, copies); drop a folder of images → one card each, named after the file
- [x] Pictures through the existing picture pipeline (downscaled to ~400 px long side, same limits and sharing as handouts)
- [x] Library in the owner's private scope `u<uid>/decks/<id>`; "Add to table" copies the design to `lobbies/<CODE>/decks/<id>` (in autosaves, Rewind, table exports)
- [x] `.critterdeck` export/import (JSON with pictures embedded)
- [x] Limits: max 200 cards per design; pictures by reference, never inside pile docs; design text capped at a few hundred KB; a deal to many people is one batched write
- [x] Table copy is frozen: "Update from library" only when no pile of that design is in play (or after a reset); a design can't be deleted while piles from it exist
- [x] Only GMs design decks in v1; players own decks the GM gives them (a pile from a GM design, owned by the player)

### 8c. GM tools
- [x] Make people draw / deal: choose people, source pile, count; face-down to them, revealed to the table, or GM-only (table sees "GM dealt 1 to Mira")
- [x] Hand visibility per pile, set at creation and locked once play starts: GM decks → GM sees hands; versus games → GM doesn't; GM always sees counts
- [x] Versus game setup (GM-hidden hands)
- [x] Card-mat scene setting: plain felt background, loose snap grid for card-only play

### 8. Later (not in this plan)
- Player-made deck designs (needs players to share pictures to the table; check the picture pipeline first)
- Decks in Critter Notes (own repo `critter-notes/`, its own release)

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
- [x] Stage renderer: layers, side-on camera with small parallax, moods, tint pass, DoF texture levels, quality tiers (rebuild the prototype first, then move into the page)
- [x] Sets: data model, starter pack and starter sets, Edit set drawer (pack / upload / draw), placing, sizing, depth snapping, lights (point / spot / rectangle)
- [x] Characters: Camp picture on the sheet, fallbacks, cut-out step (wand, brushes, optional model — check licence), fitting
- [x] Camp scenes: Go to camp / Back to the map, several camps, link camp to map scene, crossfade
- [x] Arrangement and sync: walk-on in seat order, player drag in the stage band, GM moves anything, per-person docs
- [x] First-version actions: speech bubbles, poses, NPC visitors, Rest menu

---

## 9. Interactive objects
Decided in a grilling session on 2026-12-17. The GM gives players objects that can be anything, look like anything,
and react to the table: inputs from chat, dice, map, sheets, compendium and turn order, with outputs to the same places.
All 11 systems (sheet access through common fields where a system has them).

**Model**
- The GM writes **real JS**; only the GM authors objects (players use, carry, hand over and put them down)
- **Sandbox:** each object runs in an iframe with `srcdoc`, `sandbox="allow-scripts"` and **never** `allow-same-origin`,
  CSP `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:` (no network).
  Everything goes through `postMessage` to a host API that validates every call (source window, shape, rate).
  Electron: no node in subframes. Lobby code = write access, so a planted script must be harmless: at most it draws
  inside its own box or spams requests the host rate-limits
- **Brain / view split:** `onEvent(event, state) → {state, actions}` runs only on the authoritative client
  (same writer rule as card piles: GM → lobby owner → read-only "waiting for the GM"); `render(state)` runs in each
  viewer's iframe and sends user input to the brain over `emit` with a request id
- **State:** public state in the instance doc; secret state in the GM's private scope (players never receive it);
  writes through `writePaced`, ≤ ~2/s per object
- **Budgets:** per-object time and event budget on the brain host; a "Stop all objects" switch for the GM
- **GM log:** every action an object took ("Kim: Pull → Iron lever: posted to chat, opened door"), each with undo;
  no capability prompts for players

**Look**
- **Piece** (on the map): native board shape `kind: 'object'` via `putShape`, drawn from object-supplied images
  (any outline, alpha hit-testing, rotate/scale/shadow like tokens); the object can swap its image with state
- **Close-up**: the iframe as a floating frameless transparent window (bottom sheet on phones); host owns title,
  Esc/close, focus return; at most a few open at once

**Storage**
- Template (code + image refs + default state): GM private scope `u<gmUid>/objects/<templateId>`; solo → `persistEnt` store
- Instance: `lobbies/<CODE>/objects/<id>` = `{code, state, holder, place, templateId, v}`; in autosaves, Rewind, exports.
  Holds its own code copy (players can't read the GM scope; template edits never silently break objects in play)
- Secret state: `u<gmUid>/objsecret/<CODE>/<id>` and in the GM's local saves
- Images: separate chunked, content-hashed assets (`…/assets/<hash>/<n>`, same chunking as map backgrounds),
  ≤ ~1.4 MB per image, auto-shrunk on import (WebP with alpha, size/quality stepping; oversize SVG rasterized;
  GIF/APNG → frame sheet), shrink shown to the GM; soft warning above ~8 MB per object; clients cache by hash in IndexedDB

**Place and moves**
- An instance is in someone's **tray** (shared with the cards tray), **on the map** (piece), or **attached to a sheet** (gear)
- GM moves anything; the holder puts down, hands over, or attaches to their own sheet; pickup from the map allowed unless the GM locks it

**API (v1 surface, split over 9a/9c)**
- Chat: in = messages and roll cards; out = post, roll card, whisper
- Dice: out = roll with the table's dice
- Map: in = token enters/leaves/near the piece, dropped/picked up, scene change; out = move tokens, place/remove shapes, fog, walls, lights, ping
- Sheet: common fields `name, hp, hpMax, tempHp, conditions, items, level` (T2 per-system mapping; `null` where a system has none) + `sheet.raw(path)`; holder's sheet, any sheet for GM-side code
- Compendium: look up; post to chat; add to sheet
- Turn order: turn start/end, round; add combatant, condition duration
- Objects: message another object; change own piece image

**Links, targets and regions** (decided 2026-12-17)
- **Targets:** `heal` / `damage` / `cond` take `to`: `'user'` (sheet of whoever triggered it, `ev.user`),
  `'holder'`, `'area'`, `'link'` or a token/sheet id. Without `to`, the object's own `target` applies; the GM
  sets it in More → Link to… (default: `'user'` for map pieces, `'holder'` in a tray or on a sheet)
- **Signals:** the GM wires objects together (More → Link to… → another object; at most 8 links, kept in the
  sender's instance doc). `{do:'signal', data}` delivers `{type:'signal', from:{id,label}, data}` to every
  linked object. A signal counts against the receiver's budget; chains stop after 3 hops
- **Regions:** an object can own one area per scene (rectangle, circle or polygon, drawn by the GM from
  More → Area…). Hidden from players unless the code shows it. In: `areaEnter` / `areaLeave` with the token.
  Out: `to:'area'` hits every token inside (at most 20), one GM log entry undoes all hits. A trap can be a
  region with no picture
- Only the GM sets links, targets and areas (GM-only ops through `askGM`); the code can only use them

**Accessibility**
- Required `label` and `describe(state)` (keyboard token list, screen readers, tooltips); the workshop won't save without them
- Declared **actions** ("Pull", "Drink") shown as native Critter buttons on the piece menu and in the tray, so every object works without its close-up (keyboard, screen reader, phone thumbs)
- A11Y prefs + `prefers-reduced-motion` passed into the view; workshop warns (doesn't block) on views without text or with tiny tap targets

### 9a. Runtime
- [x] Sandbox iframe + host message API with validation and rate limits; tampered instance doc can't reach the page, storage or network (checked)
- [x] Brain/view split; brain host = card-pile writer rule; read-only fallback
- [x] Instance docs, secret state, paced writes; autosave / Rewind / export round-trip
- [x] Image assets: chunked, hashed, cached; auto-shrink
- [x] Piece shape `t: 'object'` (board shapes key on `t`, not `kind`) (alpha hit-test, image swap) + close-up window / phone sheet
- [x] Tray / map / sheet places; put down, pick up (lock), hand over, attach
- [x] API: chat, dice, sheet common fields, map events
- [x] Declared actions, `label` / `describe`; GM log with undo; per-object budget + Stop all objects
- [x] Check: "lever posts to chat" and "potion heals the holder" (both hand-written) work GM + player at desktop and 375×812

### 9b. Workshop
- [ ] GM-only Object workshop: textarea editor (line numbers, tab indent, sandbox error lines), live preview of piece + close-up
- [ ] Fake-event test bar (click, chat text, token enters, turn start) that never touches the real table
- [ ] Library in GM scope across campaigns; Give to player / Place on map; template edits ask "update the ones already out?"
- [ ] `.critter-object` import/export (code + images + default state)
- [ ] Starter objects (also the docs): lever, healing potion, riddle door

### 9c. Reach
- [x] Links, targets and regions: `to` targets + `ev.user`, Link to… (target, objects), signals with hop limit, GM-drawn areas with enter/leave and area effects
- [x] Check: lever → signal → trap area deals damage to every token inside, one undo restores all; a map potion heals whoever drinks it
- [ ] Map actions: move tokens, shapes, fog, walls, lights, ping
- [ ] Compendium, turn order, object-to-object messages, `sheet.raw`
- [ ] Animated frame sheets for pieces
- [ ] More starters: crystal ball (whispers), countdown, compass pointing at a token

### 9. Later (not in this plan)
- Player-authored objects with GM approval
- Live interactive UI on the piece itself (without opening the close-up)
- Audio / Critter Sounds cues, handouts, notes as API areas

## 10. Consistency fixes

From the inconsistency report (`docs/inconsistencies.md`, branch `claude/inconsistencies-6ee7f6`). The report's line
numbers are from `6c3d626`; grep for the quoted text or symbol instead. All changes are in `crittervtt/crittervtt.html`
unless named. No new features and no protocol changes. Every wording change also updates the matching guide page in
`docs/guide/`. Check each item at desktop size and 375×812.

Decision (default, change before building if wanted): the UI word for "lobby owner or co-owner" is **GM**. Every
permission message says "Only the GM can…", and Help explains once that the GM is the lobby owner or a co-owner.
"Lobby owner" stays only where it really means the owner alone (roles, deleting the lobby).

### 10a. Wrong or misleading (do first)
- [ ] Restore confirm names everything it replaces: drawings, sheets, players, trackers, encounters, camps, fog, board shapes (`restore` confirm near "This replaces what this table has now")
- [ ] Permission messages: "Only the lobby owner can…" → "Only the GM can…" where the check is `amGM`/`isHost`; map import message matches `amGM` (`readMapFile`)
- [ ] Ctrl+S Help line: "Save the table" without the owner-only claim (`canLocalSave`)
- [ ] "Contributor access" toast → "Ask the lobby owner for Player access" (`ROLES`)
- [ ] Turn alerts use `CAMP.title` instead of the never-set `S.campaign.title` (`turnAlert`)

### 10b. Same action, same behaviour
- [ ] One delete confirm everywhere: two-step "Click again to delete", same 3 s timeout (Library cards, presets, context menus, encounters). One shared helper.
- [ ] One label per Library action, card and menu alike: "Make a copy", "Put on the board", "Add to your NPCs", "Copy to the table"
- [ ] Library "From Foundry or D&D Beyond" gated to the same three systems as the sheet menu
- [ ] Equip control hidden on systems where `gearMatters` is false (or a one-line hint there)
- [ ] Phones: a "Target" control in the token bar (the `T` key is desktop only)
- [ ] Cone measure snaps its moving end like line and circle

### 10c. Small wording
- [ ] Lobby code error: "4 to 8 letters and numbers" (`normCode`)
- [ ] Roll box `maxlength` 120 to match the parser, with a "too long" message
- [ ] Ping help: "Press and hold for a moment"
- [ ] Backup error texts point to the real menu item ("Menu › Export everything")
- [ ] PDF message: one wording ("PDFs fill character sheets. NPCs, items and classes load from Critter VTT .json files.")
- [ ] Importers: say how many items were dropped when a sheet hits the 120-item cap (`cleanSheet`)

### 10d. Design and cleanup
- [ ] Seven CSS rules under 12px raised to 12px (check layouts at 375×812)
- [ ] Remove the hidden Save button (move its icon into the menu), the hidden Table rules button and handler, `musAddFiles`, `musAddLink`, the `E2E` stub reads

### 10e. Not yet reviewed
- [ ] Inconsistency pass over the Electron shell, Homebase, Android app and `sw.js` (the report had no audit notes there)

## 11. In-app guide

The user guide (`docs/guide/*.md`, the single source, readable on GitHub too) opens inside the app as a booklet.
`_audit.md` and `_audit_parts/` are internal and never ship. New pages appear by adding Markdown files and a link
from `index.md`; nothing in `crittervtt.html` lists pages.

- [ ] Shipping: `build.mjs` copies the pages to `www/guide/` and writes `guide/index.json` (order, titles, h2 headings); `sw.js` keeps them for offline use; the artifact ships `guide/` like `srd/`
- [ ] Safe Markdown renderer: headings, lists, tables, code, links, bold, italic; escapes all HTML, relative or https links only
- [ ] The booklet window ("the Guide" block): contents with sections and the GM quickstart on top, page on the right, Prev/Next with names and a page counter, ←/→ and PgUp/PgDn, links between pages, remembers the last page
- [ ] Search across all pages, loaded on the first search, hits highlighted
- [ ] Ways in: menu item, Help, F1, `openGuide(page, anchor)`; context links from Help, the walkthrough's end and the connection-lost toasts. The Roll guide becomes `openRollGuide`
- [ ] Phones (375×812): a full-screen sheet with the contents in a drawer; design-system checks (icons, aria-labels, AA, reduced motion, ≥ 12px)
