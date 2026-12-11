# T10 – Camp & Party: access and clear use

**Goal:** make the Camp and the money side (purse, shop, loot) easy to find and use for GMs and players. Owner decisions from 2026-12-11 below; build them as written.
**Files:** crittervtt/crittervtt.html only. Anchors: `renderCampTab`, `campDefault`, `campLiveWrite`/`campLiveApply`, `campActorList`, `campArtBox`, campbar (~16058), `openCampView` (campaign title overlay), shop/purse code (~19831–20360) and its windows (~21246–21362), GM tools Tools tab "More" row, chat card buttons (~4040), bottom bar (~4421), Critter menu (~14406).
**Contract:** no Homebase protocol changes. Several shops = several docs or one doc with a list under the existing lobby state (your choice; keep old single `state/shop` tables working — migrate on read). Camp people stay in `campfolk/<id>` docs; GM add/remove reuses `visit`, plus a `gone: true` flag for removed party members (per camp).
**Branch:** t10-camp-party from main.

## Decisions (tick each when built AND checked)
- [x] 0. Bug first: `openCampView` (campaign title overlay) reuses class `campview` and picks up the camp stage CSS. Give it its own class.
- [ ] 1. Main bar: permanent **Camp** and **Party** buttons beside Notes/Library. GM gets the edit side, players the play side. GM tools keep only shortcuts; its tooltip names everything it holds.
- [ ] 2. Players see **Camp** only while the party is at a camp (short highlight when sent); they can switch camp ⇄ map (no more locked full screen).
- [ ] 3. GM **Camp** opens a Camps panel styled like the campaign tiles: one tile per camp (thumbnail), buttons **Send the party here** and **Edit**; a **New camp** tile; banner "The party is at X" + **Back to the map** while at camp. Remove "Open", "Take the party here" and the camp-switch dropdown. Editing a camp you are not in is the preview.
- [ ] 4. Editing the live camp: players see changes live; GM sees an "Editing — the party sees every change" bar in place of the normal bar; only the GM sees drawer/handles.
- [ ] 5. GM camp bar: **Rest**, **People**, **Edit**. Players: **Actions** (own poses only). **Rest** also in GM tools, so a rest works without any camp.
- [ ] 6. **People** panel (replaces Visitors): lists everyone on stage (party + NPCs) with remove; "Add a character or NPC" via a searchable list (no hidden Library drag needed; keep the drag as a shortcut). Party still arrives automatically. Players get a one-time hint "Give <name> a camp picture" in the camp when their character is a plain token; it opens the cut-out there.
- [ ] 7. One **Party** window, tabs **Purse** (all), **Shop** (GM always; players only while a shop is open, auto-opens), **Loot** (GM only). Chat cards open the matching tab. Remove "Party purse & loot" and the cross-linking footers.
- [ ] 8. GM Shop tab: **Setup** (name, markup, buy-back %, items/price/stock) and **Live** (exactly the player view + Open/Close toggle, sales with Undo). Setup edits while open show live.
- [ ] 9. Several saved shops; shop picker + **New shop** in Setup; at most one open (opening one closes the other); players only ever see the open one.
- [ ] 10. Money name (PbtA, Savage Worlds, Fate) set in the **Purse** tab: unnamed → "What does this table pay with?" (placeholder e.g. "coin"); then a small "Money: coin ✎" line. Shop/Loot show "Name the money first" with a jump button. Players: "No money yet".
- [ ] 11. Drop the camp↔scene link dropdown; Camps panel sorted by last used, first tile tagged "Last used".
- [ ] 12. Phones (body.mob, 375×812): Camp and Party near the top of the Critter menu with badges (dot on Camp while at camp; "Open" on Party while a shop is open). Party window full screen with tabs on top. Camp bar: players **Map** + **Actions**; GM **Rest**, **People**, **⋯** (Edit, Back to the map). Edit stays a bottom sheet.
- [ ] 13. Wording everywhere (buttons, tooltips, chat, walkthrough): **Camp** (never campsite/set; editor = "Edit camp"); only **Send the party here** / **Back to the map** move people; **Party** with **Purse/Shop/Loot**; **Open the shop**/**Close the shop**; chat "The <shop> is open" with a **Shop** button; the random-table "Loot" button becomes **Roll loot**.

**Done when:** every box ticked, each checked on the local Homebase (:8787) at desktop AND 375×812, as GM and as a player in a second tab; old tables with one shop / named money / camp links still load; design system rules (icons on buttons, aria-labels, AA contrast, reduced motion, 44 px touch). Then one independent review of `git diff main...t10-camp-party`.
**Not in scope:** new camp features, backend files, releases (the lead releases 1.6.0).

Read AGENTS.md first. Grep anchors, read slices only, edit surgically. Commit per box or small group (`feat:`/`fix:`). Report ≤10 lines: `T10 done|blocked · commits · checks · notes · questions`.
