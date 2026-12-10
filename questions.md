# Questions for the owner

## T5 map import: should plain "+ New scene" start fogged too?
Checked: a new scene starts with fog **off** (`FOG_DEF.on = false`). The map import turns fog on for the scene it makes.
- A: leave it, so only imported maps start fogged (**recommended**, because a blank scene with fog on looks broken)
- B: every new scene starts fogged
Waiting on it: nothing. A is built.

## T5 map import: how windows arrive in Universal VTT files
The format has no standard window field. The import reads a `windows` list (lines or `{bounds}`) and portals marked `window: true` or with a `type`/`kind` that contains "window". Everything else in `portals` comes in as a closed door.
- A: keep this (**recommended**)
- B: send a real exporter file that has windows, and the reader will be matched to it
Waiting on it: nothing.

## T5 review fix: imported walls are now multi-point rows
To keep a 1,500-wall map to a few hundred database rows, connected wall and window pieces are stored as one wall with
up to 200 points (`a: [x0, y0, x1, y1, x2, y2, …]`). Doors stay two-point. Clients older than this build drop those
rows as invalid, so an installed 1.4.0 desktop app at the same table would not see imported walls.
- A: ship it with the next release, and note it in the changelog: everyone on the table needs the new version (**recommended**)
- B: keep one row per wall piece, and accept a ~30 s import for big maps
**Decided 2026-12-09: A.** Next desktop build only after the whole plan (incl. cards and camp) is done; its changelog must say every table member needs the new version.

## T6 encounter builder: difficulty bar
The bar is built in the builder (coloured bands per difficulty, a marker for the current total, labels under it). PLAN asks for an approved mockup; the built version stands in for it.
- A: approve as built (**recommended**)
- B: send changes to the look
Waiting on it: nothing.

## T6 encounter builder: one sheet per placed monster
Every placed creature gets its own NPC sheet ("Goblin 1", "Goblin 2", …) so HP and conditions are per creature. This adds sheets to the Library; undo removes them again.
- A: keep this (**recommended**)
- B: share one sheet per creature type (HP would then be shared)
Waiting on it: nothing.

## T6 encounter builder: rolled HP for 5e
The SRD stat blocks list average HP but no hit dice. "Rolled HP" picks the die from the size (Tiny d4 … Gargantuan d20), adds the CON modifier, and uses as many dice as give the listed average. Results stay close to the stat block.
- A: keep this (**recommended**)
- B: rolled HP only for creatures whose sheet has hit dice
Waiting on it: nothing.

FYI: the 5e budget is the "XP Budget per Character" table from SRD 5.2 (CC-BY-4.0), checked in the SRD 5.2 PDF. The old 2014 thresholds and the group multiplier (not in the SRD) are gone. PF2e budgets are from GM Core (ORC).

## T7 GM requests: a second owner tab puts the lobby away
Found while testing the GM request helper: opening the table in a second owner tab (or browser) can "put away" the open lobby on start (existing `reclaimLobby` behaviour when the tab's remembered lobby differs). Not caused by the new helper.
- A: leave it for now, look at it in a later pass (**recommended**)
- B: fix it on t7-shops now
Waiting on it: nothing.

## T8a cards: approve the card tray as built
PLAN asks for final approval of the tray on the built version (desktop: hand fan at the bottom with small deck/discard stacks and one tab per deck; phone: a strip above the dice bar that opens into a sheet with two rows). The PLAN box stays unticked until you OK it.
- A: approve as built (**recommended** once you've looked at it)
- B: send changes to the look
Waiting on it: only that PLAN box.

## T8a cards: who writes the piles
Every pile change (deck, discard and hands) goes through the GM request helper (`askGM('cards', …)`): the elected GM tab writes all piles of a move, plus the board card and the chat line, in one batch. With no GM tab online the cards are read-only ("Waiting for the GM").
- A: the GM tab writes every pile, hands included (**recommended**: one writer per move, so a card can't be in two places)
- B: players write their own hand directly when no other pile is involved (sort, reorder); faster, but splits moves across writers
Waiting on it: nothing (built as A; sorting is local only).

## T8a cards: shape field name
The brief and PLAN say board cards are shapes with `kind: 'card'`. Every board shape here uses `t` for its type (`t: 'token'`, `t: 'note'`), so cards are `t: 'card'`.
- A: keep `t: 'card'` (**recommended**: matches every other shape and the existing checks)
- B: add a `kind` field as well
Waiting on it: nothing.

## T8a cards: live drag view
A card dragged on the board shows to others through the existing drawing preview (presence, at the cursor rate, only while someone else is there); only the drop is written.
- A: keep (**recommended**)
- B: no live view, others see the card jump
Waiting on it: nothing.

## T8b decks: approve the deck designer as built
PLAN asks for mockup approval first. I built it straight away so you can judge the real thing: GM menu → Deck designer… opens the library (your designs, plus the designs on this table); Edit opens one design with deck settings, a live front/back preview, the card list and the card editor. On phones it fills the screen. The PLAN box for "Per deck" stays unticked until you OK it.
- A: approve as built (**recommended** once you've looked at it)
- B: send changes to the look
Waiting on it: only that PLAN box.

## T8b decks: player-owned decks
PLAN 8b's last box says players own decks the GM gives them. t8a has no per-player pile owner, only "anyone may draw" (`free`). Giving a pile an owner changes the cards writer's rules, which is 8c ground (dealing, hand visibility).
- A: move "players own decks the GM gives them" to 8c (**recommended**)
- B: build it in 8b now
Waiting on it: that PLAN box (left unticked).

## T8b decks: self-hosted Homebase crashes on a message over 2 MB
Found while saving a 200-picture design: the browser client batches all writes of one tick into one message (100 ops, no byte cap), and `homebase-server/server.mjs` (`maxPayload` 2 MB) has no 'error' handler on the socket, so a bigger message kills the whole server (`WS_ERR_UNSUPPORTED_MESSAGE_LENGTH`). The designer now writes one picture pack (≤ 700 KB) per message, so it no longer triggers it, but any other big batch still can. Not fixed here (no protocol changes).
- A: separate small fix: handle the socket error in server.mjs and cap batch bytes in the client (**recommended**)
- B: leave it
Waiting on it: nothing in 8b.


## T8c cards: decks the GM gives a player
"Give this deck to…" (deck menu, GM) makes a deck someone's own: they draw, shuffle, look, search, deal face down or up, and choose whether others may draw. The GM's tab still writes every pile (one writer, as in t8a), so it works only while the GM is at the table. GM-only deals stay with the GM.
- A: keep (**recommended**)
- B: let owners write their own deck docs (two writers, harder rules)
Waiting on it: nothing.

## T8c cards: "GM only" deals are blind cards
A GM-only deal puts the card in the person's hand face down to them too: they see a back ("A card only the GM knows"), the GM sees the face, the chat says "The GM dealt 1 to Mara." Played onto the board it stays blind until someone turns it up.
- A: keep (**recommended**)
- B: the holder sees it too and only the chat line is hidden
Waiting on it: nothing.

## T8c cards: approve the versus dialog and the card mat
GM cards menu → Versus game…: design, name, cards each, who plays (the GM may play too), "Use a card mat on this scene". Hands of a versus deck are hidden from the GM (no "look at hand" item, board cards show backs). The mat is a scene setting (Scenes → background, "Card mat"): plain felt (#1e5a3a unless a cloth colour is set), no background picture or grid, cards snap to half squares.
- A: approve as built (**recommended** once you've looked at it)
- B: send changes (felt colour, snap size, wording)
Waiting on it: nothing; the PLAN boxes are ticked.

## T9 camp: window light code comes from a CDN
The soft "window light" (RectAreaLight) needs three.js's RectAreaLightUniformsLib, which isn't in the bundled three.js. It loads once from jsdelivr the first time a window light shows; offline it falls back to a point light.
- A: keep the CDN load (**recommended**, ~20 KB, only when used)
- B: inline it in crittervtt.html (+~20 KB for everyone)
Waiting on it: nothing.

## T9 camp: where sets are stored
Each camp is one lobby doc `campsites/<id>`; uploaded or drawn pictures are `campsitepic/<key>` + chunk docs (200 KB each, at most 12) and are swept when no camp uses them. Solo: `tt.campsites` in the browser. Camps save with the table, zip export included. (Named "campsite" because "camp" already means the campaign in the code.)
- A: keep (**recommended**)
- B: store pictures like map backgrounds instead
Waiting on it: nothing.

## T9 camp: background-removal model for cut-outs (step 3)
The plan wants an optional on-device model under MIT/Apache. @imgly/background-removal is AGPL and RMBG-1.4/2.0 are non-commercial, so both are out. Candidates: U²-Net / IS-Net (Apache-2.0) via onnxruntime-web, ~45–170 MB.
- A: U²-Net-p small (~5 MB, rougher) + wand/brushes (**recommended**)
- B: IS-Net general (~170 MB, better edges)
- C: no model, wand and brushes only
Waiting on it: step 3 builds the wand and brushes first; the model comes last.

## T9 camp: :8787 checks ran on the plain page
The worktree has no node_modules, so `app/build.mjs` can't build www for the local Homebase. Step checks ran solo on the page (:8765) at desktop and 375×812; lobby sync gets checked from step 5 if www can be built.
- A: run `npm install` in `crittervtt-desktop/app` for the worktree (**recommended**)
- B: keep solo checks until the merge
Waiting on it: multi-person checks in step 5.

## T9 camp: simplified rest rules (review low 11)
The rest card simplifies two systems on purpose: Daggerheart's short rest clears 1d4 + tier HP and 1d4 + tier Stress in one step instead of each player picking two downtime moves; Shadowrun's night's sleep clears the Stun track instead of rolling recovery tests. Both now say "the table's shortcut" on the card.
- A: keep the labelled shortcuts (**recommended**)
- B: build the full downtime-move choice / recovery tests
Waiting on it: nothing; the shortcut ships.
