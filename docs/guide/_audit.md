# Critter VTT feature audit

Audit of v1.6.0 (main at 6c3d626), made 2026-12-17. Source of the user guide. Parts: p1 core and board, p2 sheets and library, p3 scenes saves and map tools, p4 camp, cards, music, desktop, hosting, p5 gaps and verification. Entries not marked otherwise were read in code; see each part's 'Found while auditing' and p5 'Verification'. Interactive objects (PLAN section 9) are not included.

---

# Part: p1 audit: core board, dice, lobbies, chat (crittervtt.html lines ~2265-7995)

Anchors are symbols with approximate lines at this checkout. Systems: generic, dnd5e, pf2e, coc, daggerheart, pbta, blades, v5, shadowrun, savage, fate.

## Start screen, seat, onboarding

### Take a seat
- What: first-run card. Pick a name, token and colour; shown next to rolls, cursor and token.
- Where: start overlay `#onboard`, card "Take a seat" (title becomes "Your seat" when editing, button "Next" becomes "Save", Cancel only when editing). Fields: "Your name" (max 24, placeholder "e.g. Brannoc the Bold"), token grid (24 icons, titled by icon name), upload button ("Upload your own picture" / "Your picture. Click to choose another."), "Your colour · used for your dice, cursor and token" with swatches plus "Any colour". Error: "Type a name so the table knows who rolled."
- Who: everyone. Own seat chip click reopens it ("Change your name or token").
- Systems: all.
- Phone/tablet: same. Brand button on phone: title "The Critter VTT menu (Esc)", aria "Open the Critter VTT menu".
- Anchor: `openOnboard` ~4900.

### Place your picture
- What: circle crop dialog for an uploaded token picture.
- Where: after choosing a file. Drag, zoom slider, − and +, pinch, wheel, arrow keys (Shift = bigger step). Buttons "Fit", "Cancel", "Use this". Output up to 768 px PNG; seat avatars saved as 160 px JPEG (<=60000 chars, file <=20 MB).
- Errors: "Pick a picture file, like a .jpg or .png." / "That picture couldn't be used. Try another one."
- Who: everyone. Systems: all. Phone: pinch works.
- Anchor: `placeInCircle` ~4980.

### Also use it for Critter VTT's interface (interface colour)
- What: checkbox "Also use it for Critter VTT's interface: buttons, the logo, what's selected" plus row "Interface colour · only on your screen" (10 swatches, `#ff5c00` = "Critter orange", custom picker). Saves Look highlight as 'mine', 'vtt' (orange) or a hex.
- Who: everyone, local only. Systems: all. Phone: same.
- Anchor: `#obAccent`, `OB_UI_COLORS` ~4940.

### Find your table (lobby card)
- What: second start card: campaigns, new campaign, join with a code.
- Where: shown after the seat card or via Switch. Text: "Carry on with a campaign, start a new one, or join a table with the code your GM sent you." Sections "Your campaigns" / "Start your first campaign", "A new campaign", "Join a table" (code input max 8, placeholder K7QX2M, button "Join"), Cancel. Code prefills from the URL hash.
- Who: everyone. In the Android player app: intro "Type the code your GM sent you. Next time, Critter VTT takes you back to the same table by itself." and no campaign list. Hint for others: "Players: you don't need a campaign. Type the code your GM sent you below."
- Systems: all. Phone: same.
- Anchor: `showLobbyCard` ~5100.

### Your campaigns (list and campaign menu)
- What: five most recently played campaigns, each from its newest save.
- Where: cards with thumbnail (picture, logo, thumb or system emblem), title ("Untitled campaign" / "Table <code>"), sub line "system · session · date". Cog (title "Other saves and the picture", aria "Other saves of <title>, and its picture") or right-click or ContextMenu/Shift+F10 opens a menu with up to 14 saves (labels "Latest" / label / "Saved"), "Choose a picture for this campaign…" ("Shown here; the campaign's own logo is set at the table"), "Remove that picture". Enter/Space opens the card. Hints: "N older campaign(s): in the Critter VTT menu, Rewind shows every save."; "Your browser asks once more before Critter VTT can read your saves." with button "Open the saves folder <name>".
- Opening: newest save becomes a fresh lobby with a new code; an old still-open lobby of mine is dropped; a current owned lobby is closed ("Switched campaigns"); in solo it restores in place. Error: "That save couldn't be opened. Right-click the campaign for its other saves."
- Who: lobby owners/solo. Systems: all. Phone: same.
- Anchor: `renderCampList`, `campMenu`, `openCampaign`.

### A new campaign
- What: create a lobby.
- Where: tile "New campaign" ("Pick a game system, a title and your players") expands `#newCampBox`: radiogroup "Game system for a new lobby" (11 emblem chips, remembered in `tt.newSys`, shows the system hint); "Campaign title (optional, you can change it later)" (max 60, "e.g. The Sunken Crown"); campaign picture picker; "Players (one name per line; people joining pick one, everyone else watches. Passwords and more in GM tools, Players)" (placeholder Mara/Theo/Pip); button "Start the campaign"; "Or start from a backup (.zip)" (.zip/.json).
- Who: creator becomes owner. Toast: "Your table is open with the code …: send it to your players. It's new each time you start; the door button at the top shows it again."
- Systems: choose any of 11; owner can change later in table rules. Phone: same.
- Anchor: `renderSysPicker`, `createLobby`.

### Join a table (by code)
- What: join a lobby with a 6-character code (letters/numbers without 0/O/1/I).
- Where: lobby card "Join a table" or code in the page URL hash. Errors: "Lobby codes are 6 letters and numbers, like K7QX2M."; "No lobby uses the code X. Check it with whoever sent it."; "Could not reach the table…"; "The lobby X doesn't exist anymore. Create a new one or enter another code."
- Who: everyone. Systems: all (system comes from the lobby). Phone: same. Player app remembers the last table.
- Anchor: `joinLobby`, `normCode` (accepts 4-8), `CODE_CHARS`.

### Start from a backup
- What: create a lobby from a table backup (.zip or old .json).
- Where: "Or start from a backup (.zip)". Errors: "That file isn't a Critter VTT table backup. Use Export everything in the table rules to make one."; "That file is too big to be a table backup." (over 60 MB).
- Who: creator. Systems: all. Phone: same.
- Anchor: `parseTableUpload`, `readTableUpload`.

## Lobby, seats, connection

### Lobby (door button)
- What: popup `#lobbyPop` (dialog "Lobby"): code, players, leaving.
- Where: header button `#lobbyBtn` (aria "Leave", title "Lobby: the code, the players, and leaving"). Bar shows label "Lobby" and the code; buttons "Copy code" (toast "Lobby code copied. Send it to your party." or "Copying didn't work here. Click the code to show it."), the player picker `#playerBtn`, "Switch".
- Who: all; players skip the save prompt on leaving.
- Systems: all. Phone: same.
- Anchor: `#lobbyBtn`, `lobbyPop`.

### Switch table / leaving (save prompt)
- What: leaving as owner closes and wipes the lobby (a lobby lasts one evening), after saving.
- Where: "Switch" opens alertdialog "Save this table first": "Save, then leave", "Download a backup (.zip)", "Leave without saving", "Stay here". Desktop quit: "Save the table before closing?" with "Save and close" / "Close without saving" / "Cancel". Save names "Left the table" / "Closed Critter VTT". Startup `reclaimLobby` shows "Putting last time's table away…".
- Who: owner (co-owners and players just leave).
- Systems: all. Phone: same.
- Anchor: `switchLobby`, `reclaimLobby`.

### Status pill (connection)
- What: shows connection state: "Connecting", "Solo", "No lobby", "Live" / "Live · N here", "Saved".
- Where: header. Lost snapshot toast: "Lost the live board. Reload to reconnect." Board syncs the latest 1000 shapes.
- Who: all. Systems: all. Phone: same.
- Anchor: `boot`, `setStatus`; boot goes solo if `window.claude` is missing.

### Seats (who is at the table)
- What: chips for everyone present with a role badge ("owner" / "co-owner" / "watching").
- Where: `#seats`. Own chip has a "you" tag, title "Change your name or token". Others titled "Whisper to <name>" (click opens a whisper). Empty: "Nobody has sat down yet."
- Who: all. Systems: all. Phone: same.
- Anchor: `renderSeats`.

### Roles (Co-owner, Player, Spectator)
- What: owner is 'gm'; `ROLES` = Co-owner / Player / Spectator. Co-owner = host (clear board, scenes, rules, saves). Spectator touches nothing and cannot roll.
- Messages: "Your player only watches at this table. Ask the lobby owner for the player role." / "You are watching. Pick a player to roll and draw." / "You can watch this table but not change it. Ask the owner for Contributor access." / "The table is full. Clear the board to make room." / "That change did not save. Check your connection and try again."
- Who: set by owner (GM tools, Players). Solo: you are everything.
- Systems: all. Phone: same.
- Anchor: `isOwner`, `isHost`, `isSpectator`, `mayTouch`, `writeErr`.

### Players (owner-defined players and claims)
- What: owner lists players (names); accounts claim one at `lobbies/<code>/claims/<player>`; per-person data keyed by `meId()`.
- Where: new campaign box, GM tools, Players, player picker `#playerBtn`.
- Who: owner defines; players claim. Systems: all. Phone: same.
- Anchor: `S.plist`, `claims`.

### Cursors
- What: other people's cursors with a name tag; idle after 60 s; sent only when someone else is present.
- Who: all. Systems: all. Phone: no hover cursor, pings instead.
- Anchor: `#cursors`, presence.

### Ping a spot
- What: press-and-hold 600 ms on the board pings for everyone; owner holding Shift also brings everyone's view there.
- Where: board. Hint in the select flyout.
- Who: all; Shift part owner only.
- Systems: all. Phone: long-press on empty board.
- Anchor: `doPing`.

## Dice and rolls

### Dice panel and quick dice
- What: roller with dice buttons, roll box, send.
- Where: panel `#panel` ("Dice and rolls"); `#quick` buttons d3, d4, d6, d8, d10, d12, d20, d100, dF. Click adds one, right-click or Shift-click removes one; count pip on each die; title "... Click to add to your roll, right-click to take one away." The system's own dice are highlighted; others are greyed (title "(not usually used in <System>)") but usable. Existing text blocks dice ("Your message has text in it. Send or clear it to build a roll from dice.").
- Who: players and owner; spectators cannot roll.
- Systems: preferred dice differ per system; all dice usable.
- Phone/tablet: dice panel (`#sheetGrab` "Show the roll log and table"), swipe panel up for log, down to tuck away; long-press a die removes one.
- Anchor: `renderQuick`, `adjustDice`, `syncComposer` ~4600.

### Roll box (type a roll or a message)
- What: input `#rollInput` (max 300), placeholder "Tap dice, or type 2d6+3, cc60, a message"; send button aria "Roll or send", title "Roll or send (Enter)".
- Where: panel. Leading `/r` or `/roll` is stripped. `/w <name> text` (or `/whisper`) whispers; no match: "Start with a player's name, like /w Kira Meet me at the gate." Non-roll text becomes a chat message (clamped to 500 chars), in a whisper tab it goes to that whisper. Bad roll: `"<expr>" isn't a roll. Open Roll guide for examples.`
- Who: players/owner. Systems: all (see typed rolls).
- Phone: same; rolling buzzes.
- Anchor: `buildRoller` ~4670, `doRoll`.

### Typed rolls: dice expressions
- What: `NdS`, `d%`, `dF`, `!` (explode), `kh`/`kl` (keep high/low), flat numbers. Limits: count 1-100, sides 2-1000, max 20 terms, length <=120, flat <=9999. Fate dice cannot combine with `!` or keep. Pool `NdS>=T` (e.g. `8d10>=7`, `!` allowed). Suffix `vs <number>` (-9999..9999) for target.
- Systems: all.
- Phone: same.
- Anchor: `parseExpr`, `parseRoll`.

### Typed rolls: system roll forms
- What: special forms per system, each with its own result text.
- dnd5e/generic: plain dice; `ds` death save (Nat 20 "Natural 20 · Back up with 1 HP"; a 1 counts two failures; 10+ success; three successes "Stable", three failures "Dead"; stored in `tt.ds.<lobby|solo>`).
- pf2e: `1d20+5 vs 15` degrees of success when "degrees of success (Pathfinder 2e)" is set (crit at DC+10 / DC-10, nat 20/1 shift a step).
- coc: `cc<skill>[b|p 1|2]`: Critical success (1), Fumble (96+ if skill<50, else 100), Extreme (<=skill/5), Hard (<=skill/2), Regular, Failure; b = bonus die, p = penalty die.
- daggerheart: `dh[a|d][+-mod]` Hope d12 + Fear d12; doubles = Critical success; "With Hope/Fear", or "Success/Failure with Hope/Fear" with vs; `dha` adds d6, `dhd` subtracts d6.
- pbta: `pbta[+-mod]` 2d6: 10+ "Strong hit", 7-9 "Weak hit", <=6 "Miss".
- blades: `fitd<0-9>`: two+ sixes "Critical success", 6 "Full success", 4-5 "Partial success", else "Bad outcome"; 0 dice keeps the lower of two.
- v5: `v5[:]<n>[h<hunger>]` (1-30), 6+ succeeds, pair of 10s adds 2; "Bestial failure", "Messy critical", "Critical"; supports vs.
- shadowrun: `sr<n>[e]` (1-40) 5-6 hit; glitch if ones > n/2 ("Glitch" / "Critical glitch"); `e` = sixes explode.
- savage: `sw<4|6|8|10|12>[+-mod]` trait die + Wild d6, both explode; target 4 or vs; raise per 4 over; Critical failure if both first dice are 1.
- fate: `4dF+2`, ladder Legendary(8)..Terrible(-2); "Fail by N", "Tie", "Success (N shifts)", "Succeed with style (N shifts)".
- Who: all rollers. Phone: same.
- Anchor: `SYS_ROLL`, `parseRoll` ~3000-3600.

### Roll guide
- What: examples per system, click to put in the roll box (title "Put this in the roll box").
- Where: button "Roll guide" in the roller; dialog "Roll guide" with "Done"; header "This table plays <name>. <hint>". Sections: Plain dice, D&D 5e, Pathfinder 2e, Call of Cthulhu 7e, Daggerheart, Powered by the Apocalypse, Blades in the Dark, Vampire 5e, Shadowrun, Savage Worlds, Fate.
- Examples: 2d6+3, 4d6kh3, 1d8!, 1d20+5 vs 15, 8d10>=7, ds, cc60/cc60b1/cc60p1, dh+2/dha+2/dh+2 vs 13, pbta+1, fitd3, v5:7h2, sr12/sr12e, sw8+1/sw8 vs 6, 4dF+2.
- Who: all. Phone: same.
- Anchor: `GUIDE`, `buildGuide`, `openGuide`.

### Game system switching
- What: choose the table's system; quick dice, modifiers, guide, emblem, move rules and fonts follow.
- Where: owner: table rules, Game system (select + "Use this system's rules"). Players see it as the system button in `#modChips` (emblem + name + ▾, title "<name>: its own quick rolls") which opens `#sysPop` with system extras (an extra containing `|` prefills the box, title "Start typing: ..."; others roll directly, title "Roll <expr>"). Switching shows a veil "Switching to <system name>" (skipped during the splash, shortened under reduced motion).
- Who: owner/co-owner change; everyone sees. Solo: you.
- Systems: 11 (generic "Plain dice", dnd5e, pf2e, coc, daggerheart, pbta, blades, v5, shadowrun, savage, fate). Emblems: rolling-dices, dragon-head, goblin-head, squid-head, pierced-heart, mushroom-cloud, crow-dive, ankh, cyber-eye, card-ace-spades, perspective-dice-six-faces-random.
- Phone: same.
- Anchor: `switchSystem`, `renderSysTrig`, `THEMES`, `SYSTEMS`.

### Next roll only (one-shot modifier buttons)
- What: modifiers that apply to the next roll they fit, then reset; reset when the system changes.
- Where: trigger in `#modChips` (icon dice-twenty-faces-twenty, ▾; label lists waiting mods; title "For the next roll: .... Click to change." or "<System> modifiers for the next roll"; aria-pressed when waiting) opens `#modPop` "Next roll only".
- Systems: generic/dnd5e: Advantage, Disadvantage, "Crit ×2" (doubles dice). pf2e: Fortune, Misfortune, "Crit ×2" (doubles total). coc: "Bonus die"/"N bonus dice", "Penalty die"/"N penalty dice" (1,2; cancel each other). daggerheart: Advantage (+d6), Disadvantage (-d6), "Crit damage". pbta: Advantage (3d6 keep 2), Disadvantage, "+N forward" (+1,+2,-1,-2). blades: "+Nd" (1,2). v5: "+N die/dice" (1-3). shadowrun: "Edge" (sixes explode), "+N dice" (1-4). savage: situational modifier (+2,+4,-2,-4), "Raise +d6". fate: "Invoke +2/+4/+6".
- Advantage on a plain roll turns the first single die (d20) into 2 keep-high/low; with several dice and none single, the whole roll is rolled twice. Names appear in the roll label (e.g. "Critical, doubled", "Bonus and penalty dice cancel").
- Who: roller. Phone: same.
- Anchor: `MOD_SETS`, `nextMods`, `renderMods`, `applyMods`, `performRoll`.

### Hidden rolls
- What: roll in secret; the table sees "?" until revealed.
- Where: chip "Hidden" (title "Roll in secret: the table sees question marks until you reveal it"); only visible in the Table chat. Toasts "Hidden rolls on. The table sees question marks until you reveal a roll." / "Hidden rolls off." Roll entry shows "Hidden from the table" / "Hidden roll", button "Reveal to the table", then "Revealed". Stored at `data/users/<uid>/hidden-<lobby>`, 60 kept. Revealing plays the crit sound/effect.
- Who: any roller. Systems: all (system hooks Fear, Hope, Hunger, stress run 1.5 s later). Phone: same.
- Anchor: `doRoll`, `#hiddenBtn`.

### My rolls (saved rolls)
- What: rolls you make often, saved to your account.
- Where: "My rolls" with count (opens dialog "Rolls you make often, saved to your account. Tap one to roll it."). Form: Name (max 40, placeholder Strength), Dice 1-100, Die d4/d6/d8/d10/d12/d20/d100, Modifier -999..999, Roll (max 120, default 1d20). Buttons "Save roll", Cancel, "New roll", "Import .txt", "Export .txt", "Done". Rows: roll button (title "Roll <name>"), "Edit", "Delete" (two-step "Sure?"). Empty: "Save rolls you make often, like Strength 1d20+2, and roll them with one tap." Errors "Give the roll a name." / "Use a roll like 1d20+2, 2d6+1d4-1 or cc60. Roll guide lists them all." Same name replaces. Toast "Saved <name>".
- Export file `critter-rolls.txt`, format `Name: expr` per line with `#` comments ("# Critter saved rolls"). Import max 200000 bytes: "That file is too big for a list of rolls.", "Could not read that file.", "Imported N roll(s), skipped N unreadable line(s).", "No rolls found. Each line should look like  Strength: 1d20+2". Fallback text dialog: "Downloads aren't available in this view. Copy this text into a .txt file to keep it, then use Import .txt to load it again."
- Who: each person; stored at `data/users/<uid>/presets`, merged by name. Solo: `tt.presets`.
- Systems: all. Phone: same.
- Anchor: `buildPresets`, `renderPresets`.

### Roll log
- What: scrolling log of rolls, messages, system notes; max 200 entries (`LOG_MAX`).
- Where: `#log` (aria-live; follows the "Read out new messages and rolls" setting). Empty: "No rolls yet. Tap dice below to build a roll, then send it." plus a hint "Long-press a die to take one away; swipe the panel down to tuck it away." (mobile) / "Long-press a die to take one away." (touch) / "Right-click a die to take one away." (desktop).
- Entries: total, label, expression, outcome badge, dice chips (titles "(rerolled)", "(reroll)", "(bonus die)", "(not counted)", "(dropped)"), notes "N rerolled", "N bonus die/dice", badges "Critical success"/"Critical failure", "Undone". Shop entries: "Undo" (GM) and "Shop"; loot entries: "Purse". Entries are draggable; images open in the note viewer; `m.from` messages render Markdown with a credit line.
- Who: all see; spectators see. Systems: result text per system. Phone: swipe panel up.
- Anchor: `renderEntryCore`, `addLog`.

### Entry right-click menu (chat and roll entries)
- What: quick emoji row, "Reply", "Copy the text", "Copy the result", "Add to my notes" (not spectators), "Delete" (confirm "Click again to delete"). Delete: author, or host in the Table chat.
- Where: right-click or long-press (550 ms) an entry. Arrow keys/Esc navigate.
- Who: as above. Systems: all. Phone: long-press.
- Anchor: `openCtx`, entry menu.

### Replies
- What: reply to a message; chip "Replying to <name>" with cancel (title "Don't reply", aria "Cancel the reply"); quote button (title "Show the message this answers"; toast "That message is no longer in the chat.").
- Where: "↩" button (title "Reply") on an entry, or menu "Reply".
- Who: all but spectators? (writes to the log). Systems: all. Phone: same.
- Anchor: `renderEntryCore`.

### Reactions
- What: emoji reactions on messages (24 emoji in `REACT_SET`; quick set 👍 ❤️ 😂 😮 🎲 🔥 💀 🎉). Max 12 per person per message; stored at `react/<msg>__<who>`.
- Where: React button (title "React", aria "Add a reaction") or emoji row in the entry menu.
- Who: all. Systems: all. Phone: same.
- Anchor: `REACT_SET`, `REACT_QUICK`.

### Chat panel slide-away and pop-up toasts
- What: desktop chat slides away; new messages pop up bottom-right (max 4; 3 s + 45 ms/char up to 10 s).
- Where: `#chatTab` (aria "Slide the chat away" / "Show the chat"). Accessibility, "Chat pop-ups": Normal / Longer (doubles) / Until clicked.
- Who: each person. Systems: all. Phone: n/a (desktop).
- Anchor: `chatToast`, `A11Y.toasts`.

### Sound notes from Critter Sounds
- What: music app events shown in the log (📜 session, 🎵 music, 🔔 pad, 🌐 web, ⏹ stop), togglable via `tt.soundNotes`.
- Who: all. Systems: all. Phone: same.
- Anchor: `soundNotes`.

### Whispers (private chats)
- What: private chat between two people, stored at `lobbies/<code>/whispers`, not encrypted, never in the table chat, up to 200 messages per thread.
- Where: chat modes bar `#chatModes` (aria "Chats"): "Table" tab, a tab per whisper (X title "Close this whisper (Whisper › this person opens it again)"), "Whisper ▾" (title "Start or reopen a private chat") opening "Whisper to" (`#whisperPop`; entries "Your chat" / "Reopen your chat"; empty "Nobody else is at this table yet."). Also click a seat chip, or `/w name text`. Note line: "Whispering with <name>. Only the two of you see this chat." Notice bubble "<who> whispers to you" (8 s). Tab right-click: "Open" / "Close this whisper". Without a lobby: "Whispers work once you are in a lobby." Hidden button is hidden outside the Table chat.
- Who: all in a lobby. Systems: all. Phone: same.
- Anchor: `sendPrivate`, `renderChatModes`.

### Window bar (chat dock)
- What: bar of buttons for sheets and tools. Order: sheets, notes, library, camp, party, music, divider, GM tools, Build, Turns, Trackers.
- Where: `#chatDock`/`#chatBar` (aria "Windows"). Sheet buttons (title "Open <name>'s sheet"; right-click "Open/Close the sheet", "Unlink from the bar"/"Take it off my bar"); "Library" (title "Characters, NPCs, items and classes: link your sheets here"); "<N> target(s)" pip (title "Targeting .... Click to stop targeting everything."); host-only "GM tools" (title "Screen effects, fog, scenes, groups, tables, handouts, rests, shortcuts to Camps and Party, and roles") and "Build" (title "Scene builder: walls, doors, windows and lights"); "Music" (title "The music code for Critter Sounds, and your volume"); "Notes" (titles "Your notes, and your handouts for the players" for hosts / "Your notes, and what the GM shared with you" for players); "Camp"; "Party" (hosts: "The party purse, the shops and loot"; players "The party purse" with an "Open" pip); "Start a fight" (hosts, before a fight) / "Turns" (title "Show or hide the turn order"; "Open the turn order for everyone at the table"); "Trackers" / "Fear N" in Daggerheart (title "Show or hide the table trackers"). Labels compact then tighten when narrow; wheel scrolls sideways.
- Who: host-only items as noted. Systems: Fear pill only in daggerheart. Phone: bar is replaced by the burger menu (body.mob).
- Anchor: `renderChatBar`, `fitChatBar`.

### Floating windows: Turn order, Table trackers, Library
- What: draggable windows with close buttons titled "Hide the turn order", "Hide the table trackers", "Hide the Library". Library file input accepts .json,.pdf; tabs `#libTabs` aria "Sheet types".
- Who: all (hosts control content). Phone: full-page.
- Anchor: `#turnWin`, `#trackWin`, `#libWin`.

## Settings, sound, look, accessibility

### Settings (gear)
- What: popup `#soundPop` (dialog "Settings", title "Settings: dice sound, your seat, the look").
- Where: header gear `#soundBtn` (aria "Settings"); start screen cog `#obGearBtn`. Contains: "Dice sound" (mute button aria "Mute dice sound"/"Unmute dice sound", slider 0-100 default 60 aria "Dice sound volume", `#volPct`, saved `tt.vol`; releasing the slider plays a rattle, unmuting a clack), music section, "Dice feel" (touch only), "Your turn", "You" (Your seat, Look, Accessibility), "Updates".
- Who: each person. Systems: all. Phone: includes touch sections.
- Anchor: `renderSoundMusic`, `#soundPop`.

### Dice sound
- What: a Zapsplat dice-on-wood recording (embedded MP3, pitch 0.94-1.06); synthesised clacks if decoding fails.
- Who: local. Systems: all. Phone: same.
- Anchor: `DICE_MP3`, `audio`.

### Dice feel (phone)
- What: "Buzz when your dice hit the table"; "Tilt the phone to steer the dice, toss it to make them jump" (only with DeviceMotion). Only your own rolls buzz; throttle 70 ms. iOS asks motion permission on first tap of the dice panel; denial toast "Motion isn't allowed for this page, so the dice won't follow the phone. You can allow it in Settings › Apps › Safari › Advanced › Website Data, or turn it on again under the gear."
- Who: touch devices. Stored `tt.feel`. Phone only.
- Anchor: `FEEL`, `toss3D`.

### Your turn alerts
- What: "Tell me when it's my turn while Critter VTT is in the background" (touch, or where turn alerts are possible).
- Anchor: `FEEL.turn`.

### Updates (desktop and Android)
- What: desktop: checkbox "Check for updates when starting", button "Check for updates" ("You have Critter VTT <version>"). Android: "Check for updates" ("You have Critter VTT for Android <version>").
- Who: app users only.
- Anchor: `renderSoundMusic`.

### Look
- What: personal appearance, on this device only (`tt.look`).
- Where: Settings, You, Look (or Critter VTT menu); dialog "Look" ("Your own choices, on this computer. Everyone at the table keeps theirs."): "Highlight colour" (swatches, "My colour", Any colour; default own colour, orange `#ff5c00` = vtt), "Second colour" (default `#3cc4c4`), "Light or dark" (Dark/Light), "Surface tint" (0-14, default 4), "Picture colour" (Off / Soft / Full), "Fonts" (sets: Easy reading (default, Atkinson Hyperlegible Next), Zalando, Critter classic, Storybook, Arcane, Inkwell, Pulp, Neon, Jolly Roger, Studio, Dyslexia-friendly (OpenDyslexic), and "Game system fonts"), button "Back to Critter VTT's look", "Done". Fonts load from Google Fonts/Fontsource (need internet).
- Who: each person. Systems: "Game system fonts" uses each system's own type. Phone: same.
- Anchor: `openLook`, `lookPrefs`, `LOOK_SETS` ~14489.

### Accessibility
- What: dialog "Accessibility" (`tt.a11y`): "Motion" (Like my computer / Less motion / full), "Hide screen effects on my screen", "Stronger contrast", "A font for dyslexia", "Chat pop-ups", "Read out new messages and rolls", plus keyboard and phone help text.
- Where: Settings, You, Accessibility; skip links "Skip to the dice and chat", "Skip to the tokens on the board".
- Who: each person. Phone: same.
- Anchor: `openA11y` ~14559, `A11Y`, `setA11y`.

### Token list (keyboard board access)
- What: list after the board of tokens. Tab onto one: arrow keys move one square, Enter opens its sheet, Esc leaves.
- Where: `#tokList` aria "Tokens on the board"; hint "Arrow keys: move one square · Enter: open the sheet · Esc: leave". Board canvas aria "Shared drawing board".
- Who: all (mayTouch applies). Systems: all. Phone: n/a.
- Anchor: `#tokList`.

### Save the table (Ctrl+S)
- What: save the table in the browser or chosen folder, plus a Homebase autosave in lobbies.
- Where: Ctrl+S; Critter VTT menu. Header button `#saveBtn` exists but is always hidden. Toasts "Saved to <place>." (+ " The Homebase keeps one too."), "Couldn't save the table.", "Only the lobby owner and co-owners keep saves of the table."
- Who: owner/co-owner. Systems: all. Phone: same.
- Anchor: `saveByHand`, `paintSaveBtn` ~14335.

## Dice results and effects

### 3D dice
- What: 3D physics dice (three.js/cannon.js) for d3, d4, d6, d8, d10, d12, d20, tens/units (d100), fate; 2D fallback; at most 30 dice shown; hidden rolls show "?"; skipped when the tab is hidden or motion is reduced; 12 s safety timeout.
- Who: all see everyone's dice. Systems: Fate dice show +, - or blank. Phone: dice feel options.
- Anchor: `visualDice`, `toss3D`.

### Result pop-up
- What: on-board pop-up for 2.5 s with name · label (<=40 chars), total (or "?"), tag (outcome text <=60 chars coloured by tone, or "Critical success", "Critical failure", "Hidden roll", "Hidden from the table").
- Anchor: `landed`.

### Critical effects and sounds
- What: success: warm wash, light beam, 14 rays, halo, gold sparks (2.8 s), choir-like chord with bells; failure: red vignette, impact, cracks, debris (2.0 s), 480 ms screen shake (not with reduced motion), heavy impact and sour sting. Up to 3 hit points. Played on every screen unless "Hide screen effects on my screen" or reduced motion.
- Who: all. Systems: triggered by the crit rules. Phone: same.
- Anchor: `addEffect`, `soundCritSuccess`, `soundCritFailure`.

## Table rules and scene settings

### Table rules (dialog)
- What: owner's rules for every roll; non-owners see them read-only ("Only the lobby owner can change these. They apply to every roll in this lobby.").
- Where: opened from GM tools (the header `#rulesBtn` "Table rules" is always hidden). Tabs: System / Rolls / Backup. Footer: "Export rules", "Import rules", "Credits", "Close", "Save rules". Toast "Table rules saved." Errors: "Fix the highlighted fields. Values look like 1, 2 or 5-6, dice like 2d6, and every label needs a name."
- Who: owner/co-owner edit. Systems: loading a system preset resets rules.
- Phone: same.
- Anchor: `openRules`, `renderRulesForm`, `saveRules` ~7700.

### Game system (table rules)
- What: select + "Use this system's rules"; toast "Loaded <System> rules. Press Save rules to use them." Also "Rolls with "vs" a target show": "pass or fail" / "degrees of success (Pathfinder 2e)".
- Systems: pf2e uses degrees by default.
- Anchor: `#sysSelect`, `#dcMode`, `systemRules`.

### Critical rolls (rules)
- What: "Checked top to bottom. The first rule that matches wins." Rule: "Critical success"/"Critical failure" when "a die shows" / "two dice both show" / "two dice match" / "the total is at least" / "the total is at most", with die (any die, d4-d100) and values ("1, 2, 5-6"). Up to 12 rules. Buttons "Add critical rule", "Preview success", "Preview failure", row "Remove". Empty: "No critical rolls. Add one to give big moments their own effect."
- Systems: default crit d20 shows 20 / failure 1 for generic and dnd5e; other systems set their own.
- Anchor: `critList`, `testSuccess`.

### Automatic conditions (rules)
- What: "Rerolls happen before bonus dice." Rule: "Reroll" or "Add another die to" a die "showing"/"that shows" values; checkboxes "Rule is on", "Reroll again if it repeats" / "New dice can trigger this again". Up to 12. Button "Add condition". Empty: "No automatic conditions. Add rerolls (like rerolling 1s) or bonus dice (like exploding 6s)."
- Anchor: `condList`.

### Results (result labels)
- What: "Labels a plain roll by its total, like 10+ "Strong hit"." Row: Rolls of [dice] totalling [min] to [max] read [label] as [success / mixed result / failure / critical success (effect) / critical failure (effect) / note]. Up to 16, label <=30 chars. Button "Add result label". Empty: 'No result labels. Add one to name results, like 10+ on 2d6 as "Strong hit".'
- Anchor: `bandList`.

### Export rules / Import rules
- What: JSON file `critter-rules[-<lobby>].json`; import max 100000 bytes ("That file is too big to be a rules file."), import toast "Rules imported. Press Save rules to use them at this table.", error "That file doesn't contain Critter VTT table rules. Export rules from a table to get one." Fallback dialog "Table rules".
- Anchor: `exportRules`, `importRules`.

### Back up this table (Export everything / Restore / Rewind)
- What: "One .zip with the rules, background picture, drawings, every sheet, trackers, the turn order, players and the roll log." Buttons "Export everything" (file `critter-table-<lobby>-<date>.zip`: table.json, images/, sheets/, roll-log.txt, README.txt, board.png), "Restore from a file" (confirm Restore/Cancel, message lists rules/background/drawings/sheets/players), "Rewind to an autosave". Toast "Table restored." Errors: "That .zip isn't a Critter VTT table backup, or it's damaged."; "Couldn't load the zip packer. Check your connection and try again." (needs cdnjs JSZip).
- Who: owner/co-owner. Systems: system comes from the backup. Phone: same.
- Anchor: `tableData`, `exportTable`, `restoreTable`.

### Scene settings
- What: per scene: table colour, background, token movement.
- Where: dialog `#sceneBox` "Scene settings · <scene>" opened from the Scenes panel. Note: "The players see this scene now: they see changes as soon as you save." / "The players don't see this scene yet. They get these settings when you reveal it." Buttons Cancel / "Save scene"; toast "<scene> saved." Undoable.
- Who: GM (owner/co-owner). Systems: movement defaults per system. Phone: same.
- Anchor: `openSceneSettings`, `saveSceneSettings` ~7770.

### Table colour (scene)
- What: "The surface under this scene's board. Without grid lines, a fine dot marks every square's corner." Colour picker, "Use the default colour", checkbox "Grid lines", checkbox "Card mat" (title "Plain felt, no background or grid; cards snap to half squares").
- Anchor: `#clothColor`, `#clothGrid`, `#clothMat`.

### Table background
- What: "Everyone looking at this scene sees it behind the board."
- Where: "Choose image" / "Change image", "Remove", placement select ("Fill the screen", "Fit inside the screen", "Repeat as tiles", "Pin to the board, moves with the map"), Size/Zoom 10-400 step 5, Darken 0-90 step 5, "Move it to my view" (pinned mode). Picture over 25 MB: "That picture is over 25 MB. Choose a smaller one." / "Choose a picture file, like a JPG or PNG." / "Could not read that picture." Shrunk to JPEG in up to 7 chunks of 200000 chars. In solo: "This picture is too large to keep in this browser. It shows until you reload."
- Who: GM; others see read-only. Systems: all.
- Anchor: `buildBackground`, `saveBackground`, `drawBackground`.

### Token movement (scene)
- What: "A token is one square wide. Drag a token with the Select tool to see how far it moves. Turn on Grid lines above to see the squares."
- Where: "Show the distance while moving a token", "Snap tokens to squares", "Measure in" (Squares, Feet, Metres, Yards, 'Inches (Savage Worlds, 1" = 2 yards)', "Daggerheart ranges"), "One square is [0.1-1000] unit", "Diagonals" ("Every square counts once (D&D 5e)", "Diagonals alternate 1, 2, 1 (Pathfinder 2e)", "Straight-line distance"), "Use the system's measures".
- Systems presets: generic sq 1 cheb; dnd5e ft 5 cheb; pf2e ft 5 alt; coc yd 1 line; daggerheart dh 5 line; pbta, blades, fate sq 1 line; v5, shadowrun m 1 line; savage in 1 cheb. Daggerheart reads "Melee/Very close/Close/Far/Very far · N sq".
- Anchor: `MOVE_PRESETS`, `paintMoveForm`, `moveText`.

## Board

### Select and move (select tools)
- What: select modes Click (drag empty board pans), Rectangle, Lasso (drag empty board selects); Shift adds/removes; Alt-click picks one token out of a group; Delete/Backspace deletes selection; mode saved `tt.selMode`.
- Where: rail group button "Select and move: <tool>. Click again for more." flyout: titles "Click to select, drag empty board to pan", "Drag a rectangle to select", "Drag a lasso to select"; "Move the view" + Pan; checkbox "Follow whoever has the turn" (`tt.follow`). Hint: "Shift-click adds to the selection, Alt-click picks one token out of a group, Delete removes what is selected. Press and hold the board to ping a spot for everyone (the lobby owner can hold Shift too, to bring everyone's view there)."
- Who: per `mayTouch`: host and solo everything; spectator nothing; player own drawings, own tokens, own cards; walls/lights/notes host-only.
- Systems: all. Phone: touch drag; long-press token opens its menu with a buzz.
- Anchor: `buildTools`, `mayTouch`, `selMode`.

### Tool rail
- What: nav `#tools` (aria "Drawing tools"): Select group, Draw group, Measure group (click picks the last tool, second click or right-click opens flyout, `tt.lastTools`), token button, Undo, zoom, export, Clear, Scenes. Every visit starts on Select. Keys: V, H, P, L, A, R, O, T, E, M, C, B; Esc clears selection and measurement, closes pops, returns fog/wall/light/gridalign tools to select; with nothing busy Esc opens the Critter VTT menu.
- Anchor: `buildTools`, keyboard handler ~6200.

### Draw tools and Line style
- What: Pen, Line, Arrow, Rectangle, Ellipse, Text, Eraser. "Line style" popup (`#stylePop`): sections Draw, Brush (Pen (quill-ink), Marker, Pencil, "Ink brush", Highlighter (32% alpha, 3.2x width), Spray), Colour (swatches, "Any colour", aria "Pick any ink colour"), Size 1-40, Opacity 10-100 (step 5), "Pen pressure from a graphics tablet" (width 0.15-1.3x), "Fill shapes". Picking a colour also recolours selected non-token shapes (undoable). Saved `tt.style`. Shift constrains squares/circles and 45 degree lines. Eraser removes the top hit within 10/zoom (not cards). Pen strokes split at ~7900 points; strokes shorter than 3/zoom ignored.
- Shape limits (`validShape`): width 0-40; opacity 0.05-1; pen 2-8000 points; token r 6-200; text size 2-400; card cs 1-6; wall up to 200 points; light r <=60. Max 1000 shapes synced.
- Who: players draw (owner of drawing edits). Systems: all. Phone: touch.
- Anchor: `saveStyle`, `validShape`, `commitDraw`.

### Text on the board
- What: Text tool (T): click opens an inline editor (aria "Text on board"); Enter commits, Shift+Enter newline, Esc cancels, up to 2000 chars, blur commits, empty edit deletes. Double-click edits own text.
- Anchor: `#textEdit`.

### Board context menu (non-token shapes)
- What: right-click without moving (or long-press): "Read it" (note), "Edit the text" (own text), "Copy into my notes" (not spectators), "Close the door"/"Open the door", "Bring to the front", "Turn into walls" (host, drawings), "Delete". Tokens open the token menu; cards the card menu.
- Anchor: `boardMenuAt`, `openCtx`.

### Double-click / double-tap and view
- What: double-click toggles a door, edits text, turns a card, opens a token's sheet, reads a pinned note. Double-tap empty board zooms 1.8x; two-finger tap zooms out; pinch zooms. Wheel scrolls; Ctrl/Cmd+wheel zooms (0.1-8). Space-hold, middle or right button pans. Zoom buttons "Zoom in" (+), `#zoomPct` (title "Reset zoom to 100%"), "Zoom out" (-), factors 1.25/0.8.
- Anchor: `boardOpenAt`, `V`.

### Token movement and walking
- What: tokens snap to square centres when snapping is on (cards on a Card mat snap to half squares). A single token dragged without Alt walks a path round walls and tokens (`planPath`); the walk replays for everyone; toast "No way through: walls or tokens block that spot. Hold Alt to drag freely." Moving a token ends its following.
- Distance ruler: dashed ring where it started, dotted path, pill label; with speed from the sheet appends " of N ft (why)", " · can't move (why)", " · over speed" (red `#e0564a`). Speed read for dnd5e/pf2e/generic (`speed`, ft) and savage (`pace`, in) only.
- Who: per `mayTouch`. Phone: touch drag.
- Anchor: `moveDelta`, `moveSquares`, `drawMoveRuler`, `speedOf`.

### Elevation
- What: `shape.elev` in the table's unit, stepped by one square, range +-9999. In the air a token draws up to SQ/3 higher and 16% larger, with a shadow on its true square; below ground it draws up to 26% smaller. Reduced motion drops lift and size. Measure tools count height.
- Where: PageUp/PageDown raise/lower selected tokens; Alt+wheel raises/lowers the token under the pointer or the selection. Undoable.
- Who: tokens you may touch. Systems: all (unit follows the scene's movement setting). Phone: no keyboard path noted.
- Anchor: `elev`, `moveSquaresH`.

### Undo
- What: stack of 100. Ctrl/Cmd+Z or rail button "Undo (Ctrl+Z)". Toast "Nothing to undo." / "Undone: <said>". Cards that have since moved: "That card has left the board since: nothing to undo for it." / "Those cards have left the board since: nothing to undo for them."
- Anchor: `pushUndo`, `undo`.

### Measure (line, cone, circle)
- What: tools Measure a line (M, measure-tape), cone (C, fire-breath), circle (B, radar-sweep). Shared live to everyone via presence; tokens inside glow. Label: distance, "radius" for circles, "cone · N°", " · N token(s)". Line and circle snap to square centres when snapping is on; the cone does not. Cone wheel changes angle by 5 degrees (10-180, default 53, `tt.coneAngle`; toast "Cone N°").
- Where: popup "Measure": "Drag from where it starts. While measuring a cone, scroll to widen or narrow it. Tokens inside light up for everyone. Esc clears it." Button "Clear the measurement".
- Who: all but spectators? (presence). Systems: unit per scene setting. Phone: touch drag.
- Anchor: `measure`, `moveRules`.

### Add token / token button
- What: token tool button in the rail (`buildTokenBtn`) for placing tokens.
- Anchor: `buildTokenBtn`.

### Export the board as an image
- What: rail button "Export the board as an image" (treasure-map) opens a menu: "PNG image" (Sharp lines, larger file), "JPEG image" (Smaller file). File `critter-<lobby|board>.png|jpg`, 40 unit pad, scale <=2, <=8000 px, filled with table colour. Toasts "The board is empty. Draw something first.", "The board is too large to export. Try clearing some drawings.", "Saved <file>", "A save prompt is already open." Fallback dialog "Your board": "Downloads aren't available in this view. Right-click the image (or long-press on a phone) and save it."
- Anchor: `exportImage`, `#imgMenu`.

### Clear the board
- What: rail button "Clear the board: pick drawings, tokens, walls, lights, fog… (lobby owner and co-owners)" (trash-can, `#clearBtn`, hidden for non-hosts). Dialog "Clear the board": "Pick what to delete. Undo brings it back." Scope "This scene (<name>)" / "All scenes"; checkbox "Only what's on the GM layer"; categories Drawings, Text, Enemy and NPC tokens, Player tokens, Walls and doors, Lights, Notes, Fog (and cards excluded) with counts; button "Delete N things" / "Delete the fog" / "Nothing picked". Toasts "Deleted N things." / "Fog reset." / "Only the lobby owner can clear the board." Defaults: Drawings and Text ticked.
- Who: host. Systems: all. Phone: same.
- Anchor: `clearBoard`, `CLEAR_CATS` ~7338.

### Scenes button
- What: rail button "Scenes: prepare and reveal scenes (lobby owner and co-owners)" (theater-curtains, `#scenesBtn`).
- Anchor: `#scenesBtn`.

### Cards on the board
- What: dragging a card over the tray hands it to the hand; dragging shapes over the Notes window copies them to notes; delete of selected cards sends them back to the deck.
- Anchor: `overTray`, `overNotes`, `cardsBoardTo`.

## Found while auditing

1. Lobby code message says "6 letters and numbers" while `normCode` accepts 4-8 and the join input allows 8 (`joinLobby`/`normCode`).
2. `#rulesBtn` ("Table rules") in the panel header is always hidden by `updateOwnerUI`; table rules only open from GM tools. The markup button is dead.
3. `#saveBtn` is always hidden (`paintSaveBtn` sets `b.hidden = true`); its title and "needs permission" styling are dead UI.
4. `writeErr` toast "Ask the owner for Contributor access" is a leftover from the claude.ai artifact permission model; Critter has Player/Co-owner/Spectator roles.
5. `E2E` object is unused ("whispers no longer use keys"); whispers are not encrypted, easy to assume otherwise.
6. Credits dialog OGL section is the placeholder "The license text still needs to be added here." (known).
7. `#lobbyBtn` aria-label "Leave" differs from title "Lobby: the code, the players, and leaving".
8. `#rollInput` maxlength 300 but `parseExpr` rejects expressions over 120 chars; chat clamps to 500.
9. `applyFonts` references `f.m` that `lookFontSet` never defines (dead code).
10. `buildPresets` wires `#creditsBtn`/`#creditsClose` (Credits) inside the saved-rolls builder; odd place.
11. Quick-dice title only says "right-click to take one away"; Shift-click also works (undocumented).
12. Esc with nothing busy opens the Critter VTT menu; not in the rail help.
13. `/w`, `/whisper`, `/r`, `/roll` text commands are not listed in the Roll guide.
14. `GUIDE` omits parser forms: `d%`, `kl`, `!` in pools, `dhd`, bare `pbta`, and `ds` is only under D&D 5e.
15. Movement-speed read on the ruler only works for dnd5e/pf2e/generic (ft) and savage (in); all other systems never show a speed.
16. Measure cone does not snap while line/circle do (inconsistent).
17. Plain wheel scrolls the board; zoom needs Ctrl/Cmd. This matches the Help text and is a design choice, not an inconsistency.
18. Look fonts need internet (Google Fonts/jsDelivr); backup export/restore need cdnjs (JSZip). Offline these degrade or fail ("Couldn't load the zip packer...").
19. Table rules wording mismatch: panel hint says "Use Export everything in the table rules" while restore error says "Use Export everything at a table" (`readTableFile`/`readTableUpload`).
20. Rules dialog backup copy says restore includes "players" but spectators cannot, and non-host sees the Backup tab without export buttons hidden (host check only inside `exportTable`; `tableExport` button not hidden for non-hosts in `renderRulesForm`).
21. `chatToast` skips 'sys' entries, so system notes never pop up while the chat is slid away.
22. Restore replaces encounters, camps, fog, handouts and trackers silently beyond what the confirm message lists (`restoreTable`).

---

# Part: Audit part 2: sheets, Library, importers, creators, level-up

Source: `crittervtt/crittervtt.html` lines 7995-13442 plus `crittervtt/srd/index.json`. Line numbers approximate (grep the symbol).
The 11 systems: generic, dnd5e, pf2e, coc, daggerheart, pbta, blades, v5, shadowrun, savage, fate. "Plain dice" is the generic system's name.

## 0. Cross-system tables (read first)

### Table A: what each system has
| System | Class label | Spells label | Features label | Origins label | Item gear maths | SRD data | Level-up button | Creator | PDF map | NPC stat block |
|---|---|---|---|---|---|---|---|---|---|---|
| generic | Class | Spells | Features | Origins | no | no | Level up | generic (name, stats, class) | yes | same as PC |
| dnd5e | Class | Spells | Feats & features | Races & backgrounds | yes (AC, saves) | yes | Level up | full (8 steps) | yes | yes |
| pf2e | Class | Spells | Feats | Ancestries & backgrounds | yes (AC) | yes | Level up | full (8 steps) | yes | yes |
| coc | Occupation | Spells | none | none | no | no | Development phase | rolls + point spend | yes | yes |
| daggerheart | Class | Domain cards | Features | Ancestries & communities | yes (armor score, thresholds) | yes | Level up | full (7 steps) | yes | yes (Adversary) |
| pbta | Playbook | none | Moves | none | no | no | Improve | playbook + stat line | yes | yes (Threat) |
| blades | Playbook | none | Special abilities | Heritage & background | no | yes | Advance | playbook, heritage, dots, ability | yes | yes (faction) |
| v5 | Clan | Rituals | Powers | Predator types | no | no | Spend experience | clan, attributes, skills, disciplines | yes | yes |
| shadowrun | Archetype | Spells | Qualities | Metatypes | no | no | Spend karma | priority table | yes | yes |
| savage | Archetype | Powers | Edges | Ancestries | no | no | Advance | attributes, skills, hindrances, edges | yes | yes (Extra / Wild Card) |
| fate | Archetype | none | Stunts | none | no | yes | Milestone | aspects, pyramid, stunts | yes | yes |

### Table B: SRD content shipped (`srd/index.json`, version 1; counts per kind)
| System | items | classes | features | spells | origins | NPCs | Licence / credit line |
|---|---|---|---|---|---|---|---|
| dnd5e | 599 | 24 | 408 | 319 | 14 | 334 | CC-BY 4.0: SRD 5.1 via 5e-bits; SRD 5.2 for XP budgets |
| pf2e | 564 | 12 | 866 | 537 | 70 | 413 | OGL 1.0a and ORC: Pf2eTools; GM Core budgets |
| daggerheart | 346 | 27 | none | 189 (domain cards) | 27 | 129 | DPCGL |
| blades | 56 | 7 | 56 | none | 20 | none | CC-BY 3.0 |
| fate | none | none | 54 (stunts) | none | none | none | CC-BY 3.0 |
| generic, coc, pbta, v5, shadowrun, savage | none | none | none | none | none | none | no SRD tab (button disabled) |

### Table C: which importers work for which system
| Path | generic | dnd5e | pf2e | coc | daggerheart | pbta | blades | v5 | shadowrun | savage | fate |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Critter .json sheet (export/import) | yes | yes | yes | yes | yes | yes | yes | yes | yes | yes | yes |
| Fillable PDF to character | yes | yes | yes | yes | yes | yes | yes | yes | yes | yes | yes |
| Foundry actor (PC) | no | yes | yes | no | yes | no | no | no | no | no | no |
| Foundry actor (NPC) | no | yes | yes | no | yes | no | no | no | no | no | no |
| D&D Beyond character (link or JSON) | no | yes | no | no | no | no | no | no | no | no | no |
| Content importer: zip / LevelDB / NeDB / json packs | no | yes | yes | no | yes | no | no | no | no | no | no |
| D&D Beyond content through Homebase | no | yes | no | no | no | no | no | no | no | no | no |

### Table D: sheet-area differences (who can do what)
| Action | GM / lobby owner | Player (own sheet) | Player (other's sheet) | Spectator |
|---|---|---|---|---|
| See char sheet | all | own | not unless `canSee` | no sheet made |
| See NPC | all | only if "Shared with players" | same | same |
| See item, class, spell, feature, origin | all | all | all | all |
| Edit | all | own (`canEdit`) | no | no |
| Add NPC, item, class etc. to Library | yes | no ("Only the lobby owner can add NPCs, items and classes.") | no | no |
| Save embedded item to Library | yes | "Only the lobby owner keeps the Library." | same | same |
| Content import, party level-up, SRD "Copy to table" | yes | no | no | no |

Solo (no lobby): you are `'local'`, own everything; sheets live in `localStorage` `tt.ents`; there is no player list, so no assign select and no sharing toggle. Shared: sheets saved to `<lobby>/ents/<id>` (debounced 1200 ms, 3-way field merge on conflict).

---

## 1. Sheets as documents

### Sheet kinds (entities)
- What: every sheet is an "entity" `{id, kind, sys, owner, name, shared, linked, data, img, imgT}`. Kinds and icons: Character (id-card), NPC (hooded-figure), Item (open-treasure-chest), Class (scroll-quill), Spell (spell-book), Feature (upgrade), Origin (family-tree).
- Where: Library tabs; sheet window `aria-label` "<Kind> sheet".
- Who: see Table D.
- Systems: kind labels per system in Table A; coc has no features or origins, pbta and blades no spells, fate no spells or origins (tabs hidden when `kindOn` is false).
- Phone/tablet: same; sheet windows fill the page.
- Anchor: `ENTS`, `KIND_SYS`, `KIND_ICON` ~7995-8100

### Sheet limits and saving
- What: `cleanSheet` caps arrays at 120 items, objects at 500 keys, depth 5, strings 4000 characters. Names clamp to 60. Saves are debounced 1200 ms; concurrent edits merge field by field (`rowMerge`, `entBase`).
- Where: automatic.
- Who: all editors.
- Systems: all.
- Phone/tablet: same.
- Anchor: `cleanSheet`, `persistEnt`, `saveEntNow`

### Your base character (auto-created blank sheet)
- What: everyone seated (not spectators) gets one blank sheet per system once (`ensureBaseChar`). Old `S.sheets` migrate (`myChar`).
- Where: automatic; opened by the bar's "Sheet" button.
- Who: GM and players.
- Systems: one per system.
- Phone/tablet: same.
- Anchor: `ensureBaseChar`, `myChar`

### Open my sheet (bar "Sheet" button)
- What: opens the linked character. With no profile, opens onboarding; shared with no lobby, opens the lobby card; no linked sheet, switches the Library to Characters with toast "No sheet is linked. Click the link symbol on one of your characters, or make a new one."
- Where: bar button for a linked char/NPC; right-click: "Open the sheet"/"Close the sheet", "Unlink from the bar" (chars you can edit) or "Take it off my bar" (NPC pins).
- Who: everyone with a sheet.
- Systems: all.
- Phone/tablet: same (bar scrolls).
- Anchor: `openMySheet` ~9812, bar build ~4440

### Link to the bar (link button)
- What: puts a character on your bar as its own button (several allowed).
- Where: link symbol on a Library character card and sheet header. Title "Linked: it has its own button in your bar. Click to unlink." / "Not linked. Click to give it a button in your bar."; aria-label "Unlink from the bar" / "Link to the bar".
- Who: GM, or the owner.
- Systems: all.
- Phone/tablet: same.
- Anchor: `linkBtn`, `setLinked`

### Pin an NPC to the bar
- What: GM or a player given an NPC can pin it to their own bar. Stored per browser per table in `tt.npcpins.<lobby|solo>`, max 24.
- Where: pin button; title "Click to give this NPC a button in your bar." / "In your bar. Click to take it off."; aria-label "Put it in the bar" / "Take it off the bar".
- Who: whoever can open that NPC.
- Systems: all.
- Phone/tablet: same.
- Anchor: `setNpcPin`

### Sheet window
- What: a floating window per sheet. Second and later windows are offset 26 px. Non-character, non-NPC windows narrow to 460 px if wider than 520. An embedded item/spell/feature opens as a child card beside its parent (not on phone); closing the parent closes the children. If the window has focus when the sheet updates remotely, the refresh is deferred.
- Where: header icons; windows use Floating windows (see p3 part for drag/resize/pop-out).
- Who: anyone who `canSee`; fields read-only without `canEdit`.
- Systems: layout differs (section 2).
- Phone/tablet: fills the screen; rolling from a sheet closes the window on phone so the dice show.
- Anchor: `entWindow`, `renderWin`, `openEmbedded`, `closeEntWin`, `refreshEntWin`

### Open a sheet you cannot see
- What: toast "Only the lobby owner can open that sheet." for an unshared NPC and similar.
- Where: `openEnt`.
- Who: players.
- Systems: all.
- Phone/tablet: same.
- Anchor: `openEnt`

### New character / A blank character sheet
- What: creates a blank sheet. The first is named after your profile name and linked; later ones are "New character".
- Where: Library > "New or import" > "A blank character sheet".
- Who: GM and players (players only in Characters tab).
- Systems: the table's current system.
- Phone/tablet: same.
- Anchor: `newCharacter`

### NPC "Shared with players" toggle
- What: GM toggle on an NPC sheet. Label "Shared with players" / "Only you see this"; title "Let players open and roll this NPC".
- Where: NPC sheet header.
- Who: GM.
- Systems: all.
- Phone/tablet: same.
- Anchor: `entWindow` header

### Played by (assign select)
- What: GM hands a character or NPC to a person. Options "Played by <name>"; select title "Who plays this sheet: they can open, change and roll it"; aria-label "Who plays <name>". Handing over a character relinks it to the new player's bar if they have none, and recolours its tokens. Toast "<name> is now played by <you|name>."
- Where: Library card (GM only) and sheet header.
- Who: GM only.
- Systems: all.
- Phone/tablet: same.
- Anchor: `assignSelect` ~13422, `assignEnt` ~13430, `tablePeople`

### Sheet picture (portrait)
- What: pick an image; cropped square, stored as a 256 px WebP (about 110 kB max) plus a 64 px one that travels with each chat roll. Rolls from this sheet, or with its token selected, show the picture and sheet name. Its tokens use it. Placed through a circle crop dialog "Place the portrait".
- Where: portrait button on the sheet; title/aria-label "Choose a picture for this sheet" (read-only: "Sheet picture"); "Remove the picture" button. Hint "Rolls from this sheet, or with its token selected, show this picture and its name in the chat. Its tokens use it too." Error toast "That picture could not be read." Accepts `image/*` up to 25 MB.
- Who: editors.
- Systems: all.
- Phone/tablet: same.
- Anchor: `portraitBox` ~13383, `sheetPics` ~13367

### Rolling as a sheet (chat face)
- What: chat entry shows the sheet's name and picture when it rolled as one (`rollAsEnt`, `entryFace`; name clamped 30).
- Where: chat.
- Who: all.
- Systems: all.
- Phone/tablet: same.
- Anchor: `rollAsEnt` ~13403, `entryFace`

### Sheet header gear menu
- What: menu (aria "More: export, import, turn order"): "Add to the turn order", "Put a token on the board", "Export as a file" (.json), "Import a file or PDF" (chars) / "Import a file", "From Foundry or D&D Beyond" (dnd5e chars and NPCs for GM) / "From Foundry VTT" (pf2e, daggerheart; chars only), "Character creator" (hint "Start this sheet over, step by step").
- Where: sheet window header.
- Who: editors.
- Systems: the D&D Beyond wording only on dnd5e; the other eight systems get only the file/PDF import (PDF for characters only).
- Phone/tablet: same.
- Anchor: `entWindow` menu

### Rule-roll chips (roll buttons on a sheet)
- What: all HB builders (`HB.text/num/area/out/rb/dots/check/sel/list`) read and write the current sheet; roll buttons call `rollSheet`, which applies conditions (`condAdjust`: advantage, penalties, fewer dice, automatic failure) for char and NPC hosts.
- Where: roll buttons on every sheet.
- Who: editors.
- Systems: roll expression types per system in section 2.
- Phone/tablet: window closes after the roll.
- Anchor: `rollSheet`, `condAdjust`, builders ~7636

### Conditions box
- What: conditions (poisoned, prone and the like) saved on the sheet; its rolls take them into account. Sits under the header for characters.
- Where: sheet; token right-click > "Conditions" (hint "Mark poisoned, prone and the like"; "These are saved on the sheet, and its rolls take them into account.").
- Who: editors.
- Systems: all.
- Phone/tablet: same.
- Anchor: `condAdjust`, `openTokMenu`

---

## 2. Per-system sheet layouts (`SHEETS[sys].build`)

### Layout overview
| System | Title | Main numbers | Roll type | Special |
|---|---|---|---|---|
| generic | Character | Stat list (Stat, Mod); Rolls list | 1d20+mod | Notes |
| dnd5e | Character sheet | 6 abilities 1-30; proficiency bonus 0-10 (default 2); Inspiration; AC; speed; HP max/current/temp | d20+mods; skills with 3-state dots (none, proficient, expertise) | 18 skills, saves, passive Perception, Initiative into turn order, hit dice "Spend", death saves "Death save", Attacks & spellcasting (Hit/Dmg), Equipment & coins |
| pf2e | Character sheet | ability modifiers -5..10; level 1-20 | rank selects U/T/E/M/L = 0/2/4/6/8 plus level | "Target DC (optional)" gives "vs DC", Fort/Ref/Will/Perception, 17 skills, hero points 3, Dying (4), Wounded (0-9), "Recovery check", Class DC, Strikes 1st/2nd/3rd (MAP -5/-10, Agile -4/-8) |
| coc | Investigator | 8 characteristics with half and fifth values; HP; Sanity; Luck 50; MP; damage bonus; Move 8 | `cc<v>` d100 roll-under; bonus/penalty dice via "Next skill roll" select | "Sanity roll", "Luck roll", 45 default skills with tick box, Weapons list, Backstory, Gear |
| daggerheart | Character sheet | 6 traits -5..6; Evasion 10; Armor and slots; thresholds Minor 1 / Major 7 / Severe 13; HP slots (1-12, default 6); Stress 6; Hope 6; level 1-10 | `dh+mod` Hope/Fear duality | Weapons (trait, range, damage), Experiences (+2, "With" trait), Inventory, Features & domain cards |
| pbta | Playbook | stats Cool, Hard, Hot, Sharp, Weird -3..4 with a highlight checkbox | `pbta+stat` | Harm clock 6, Stabilized, Experience 5, Improvements, Moves list, Hx list, Gear & barter |
| blades | Scoundrel | alias, crew, playbook, heritage, background, vice; Stress 9; 8 trauma checkboxes; harm 3/2/1; Armor/Heavy/Special; Coin 4; Stash 0-40; 3 attributes with 12 actions 0-4 dots, XP tracks of 6 | resistance roll; dice pool | "Before you roll": Push yourself (+1d, 2 stress), Assist from a teammate (+1d), Devil's bargain (+1d); Playbook advancement 8 |
| v5 | Character sheet | 9 attributes, 27 skills; Health; Willpower; Hunger 5; Humanity 10; Blood potency 0-10 | click an attribute and a skill to build a pool; Bonus dice -10..10; Difficulty 0-15; "Roll the pool" | Willpower roll, "Rouse check" (1d10>=6), Disciplines, Advantages & flaws |
| shadowrun | Runner sheet | 10 attributes (Essence 0-6); Composure, Judge intentions, Memory; Limits; Karma, Nuyen | pools; Initiative "REA+INT + 1d6" into turn order | Edge dots and "Push the limit with Edge (spends 1 Edge, 6s explode)"; Condition monitors Physical (8+body/2) and Stun (8+willpower/2); wound modifier -1 per 3 boxes; Active skills, Weapons, Qualities, Gear |
| savage | Character sheet | 5 attributes d4-d12; Rank (Novice to Legendary), Advances 0-40; Pace 6; Parry; Toughness; Fighting die; wounds 3; fatigue 2; bennies 5 | `sw<die>` with Wild Die | Skills list, Weapons, Edges, Hindrances, Gear |
| fate | Character sheet | Aspects (High concept, Trouble, 3 Aspects); pyramid Great +4 x1, Good +3 x2, Fair +2 x3, Average +1 x4; Stress Physical/Mental; Consequences Mild 2, Moderate 4, Severe 6; Refresh 3; Fate points 10 | `4dF+n`; "Opposition (optional)" -4..12 | Stunts |

### Spellcasting header (`spellHeader`)
- What: spell stats above a spell list. Only dnd5e, pf2e, daggerheart.
- Where: spells box.
- Who: editors.
- Systems: dnd5e: "Spellcasting ability" select, "Save DC {8+pb+mod} · attack +x", slot dots per level, details "Spell slots per level" (slotmax1-9). pf2e: Spellcasting attribute and Proficiency selects, "Spell DC {10+atk} · attack" (no slot/focus tracking). daggerheart: Spellcast trait select, default knowledge. Others: plain list, no header (coc, v5, shadowrun, savage, generic).
- Phone/tablet: same.
- Anchor: `spellHeader`

### Sheet body order
- What: character: portrait, layout (conditions box under the header), classes, origins (if the system has them), features, spells, inventory. NPC: portrait, stat block, features, spells, inventory.
- Where: sheet.
- Who: all.
- Systems: boxes hidden by `kindOn`.
- Phone/tablet: single column.
- Anchor: `entWindow` body

---

## 3. Items and gear

### Item sheet
- What: item document with title bar fields "Item name" and "Quantity" (0-9999) and a per-system field set. Checkbox "Equipped (worn or held)"; hint "Equip it and the sheet's defenses change with it." Rolls shown as buttons.
- Where: Library > Items; open from inventory.
- Who: GM creates; owners edit embedded copies.
- Systems (`ITEMS[sys]`):

| System | Fields | Rolls |
|---|---|---|
| generic | Type, Roll, Bonus, Notes | by roll |
| dnd5e | kind: weapon, armor, shield, gear, consumable, magic; "Attacks with" (Str, Dex, Finesse, Int, Wis, Cha), Proficient, Magic bonus, Damage dice and type, Range, Properties; Armor type (light, medium, heavy), Armor class, Strength needed, "Disadvantage on Stealth"; "AC bonus while equipped"; "Saving throw bonus while equipped"; Healing dice | Hit, Dmg, Heal |
| pf2e | "Attacks with", Proficiency, Category, AC bonus, Dex cap, Hardness, "Item bonus (potency rune)", Damage die, "Damage dice" (striking), Agile, Healing dice, Traits | 1st, 2nd, 3rd, Dmg |
| coc | skill, "Skill % if not on the sheet", damage, "Add damage bonus (melee)", range, "Attacks per round", Malfunction | skill roll, damage |
| daggerheart | kind: weapon, armor, item, consumable; Trait, Range (Melee to Very Far), Damage die d4-d20, bonus, Physical/Magic, Burden, "Adds to Armor Score while equipped", Armor score, "Base thresholds (major / severe)" default "7 / 15", "Roll when used", Feature | Attack, Dmg |
| pbta | Tags, Harm 2, "Roll +" stat | by stat |
| blades | Load 0-3, "Fine (+1 effect)" | none |
| v5 | Attribute, Skill, "Damage bonus" | pool |
| shadowrun | skill, attribute, Damage, AP, Mode | pool |
| savage | skill, damage "Str+d6", AP, range | die |
| fate | Skill, "Bonus when used" | `4dF` |

- Phone/tablet: same.
- Anchor: `ITEMS`, `normalizeItem`

### Gear changes the sheet (applyGear)
- What: equipped items change defenses. Only dnd5e, pf2e and daggerheart. dnd5e: AC from armour plus Dex by type (light full, medium cap, heavy none), shield +2, magic bonuses, Unarmored Defense for Barbarian (Con) and Monk (Wis), saving throw bonus; warnings "speed −10 ft: needs Str N" and "disadvantage on Stealth". pf2e: AC = 10 + Dex (capped) + proficiency + item bonus + potency; shield value kept as `shieldac`. daggerheart: Armor score + bonus, thresholds = base + level.
- Where: automatic on equip, on class/level change.
- Who: editors.
- Systems: only the three above; the other eight ignore equipped state.
- Phone/tablet: same.
- Anchor: `applyGear` ~8172, `gearMatters`

### Inventory box
- What: list of item rows. Empty hint "Drag items here from the Library, or from another sheet." Row: drag handle, equip button (fist; torch for light sources), name button opens the item, quantity input, roll buttons, remove ×. "Add item" creates "New item". Money row for characters when the system has currency (`moneyDef`). Torch, lantern, candle items light the area around the token (`itemLight`).
- Where: sheet bottom. Row right-click: "Open", "Equip"/"Unequip", "Roll: <label>", "Remove from the sheet" (confirm "Click again to remove").
- Who: editors.
- Systems: all; auto-equip logic per Gear above; currency per system (`moneyDef`).
- Phone/tablet: same.
- Anchor: inventory box ~9100, `equipItem`, `putItemOn`

### Auto-equip on drop
- What: dropping armour or a shield on a dnd5e/pf2e/daggerheart character with none worn equips it; `equipItem` swaps out the same kind.
- Where: drag from Library or another sheet.
- Who: editors.
- Systems: three systems.
- Phone/tablet: drag works via touch drag only where the browser supports it (use "Give to..." select instead).
- Anchor: `putItemOn` ~9242

### Give to... / Add to... select
- What: on Library cards (items "Give to…", others "Add to…"); lists every sheet of the system that can take that kind (name clamped 30, " (NPC)" suffix). aria-label "Give to".
- Where: Library card actions.
- Who: owners of target sheets.
- Systems: `sheetAccepts`: character takes item, class, spell, feat, origin; NPC takes item, spell, feat.
- Phone/tablet: the select is the touch alternative to dragging.
- Anchor: `giveSelect` ~12258

### Drag and drop of Library things
- What: `DND` mime `application/x-crittervtt`. A drop on a sheet runs `dropOnSheet`; toasts "<Kind> sheets don't take <kind label>.", "That <label> belongs to <System>.", "<name> added to <sheet>: <gear>". Moving between sheets (`from`+`list`+`idx`) removes it from the giver; GM can move anything, a player only their own. `giveItem(itemId, targetId)`. Drop targets show `dropok`.
- Where: sheets, board, turn window.
- Who: see Table D.
- Systems: all (system must match).
- Phone/tablet: limited; use the select.
- Anchor: `dragPayload`, `wireDrop`, `dataFromPayload`, `dropOnSheet`

### Save embedded item to Library
- What: button on an embedded item/card; GM only (others see "Only the lobby owner keeps the Library.").
- Where: embedded card window.
- Who: GM.
- Systems: all.
- Phone/tablet: same.
- Anchor: `openEmbedded`

---

## 4. Classes, spells, features, origins

### Class sheets and "Add class"
- What: class document per system; dropping onto a character runs `applyClass`; toast "<Class> added to <sheet>." Numbers it changed stay when removed.
- Where: Library Classes tab; classes box on the sheet (collapsible details, Remove button title "Take it off this sheet. Numbers it changed stay as they are.", hint "Drag a class here from the Library.").
- Who: GM creates; owner applies.
- Systems:

| System | Label | What it sets |
|---|---|---|
| generic | none (Class box via KIND) | text only |
| dnd5e | Class | hit die, two saves, proficiencies, spell ability; sets class level, hd, saves |
| pf2e | Class | key ability, HP per level, proficiency ranks |
| coc | Occupation | "Credit rating range" 9-30 |
| daggerheart | Class | Domains, Evasion 10, HP 6, Hope feature |
| pbta | Playbook | features become moves |
| blades | Playbook | XP trigger, special abilities |
| v5 | Clan | Disciplines, Bane, Compulsion |
| shadowrun | Archetype | Role |
| savage | Archetype | Edges and Hindrances |
| fate | Archetype | suggested aspects and stunts |

- Phone/tablet: same.
- Anchor: `CLASSES`, `applyClass`

### Origins
- What: `applyOrigin` blocks duplicates with "X already has Y."
- Where: origins box; Library Origins tab (hint "Drag a <origin label> onto a character sheet to fill in those parts of it.").
- Who: owner.
- Systems: defined for generic, dnd5e (race, subrace, background), pf2e (ancestry, heritage, background), daggerheart (ancestry, community), blades (heritage, background, vice). v5, shadowrun, savage have an origins label in the UI but fall back to the generic origin definition; coc, pbta, fate hide the tab.
- Phone/tablet: same.
- Anchor: `ORIGINS`, `applyOrigin`

### Spells / Domain cards / Powers / Rituals
- What: embedded spell cards; sorted by level; tag shows Cantrip, "Rank n" (pf2e), "Level n", or Daggerheart domain + L<level>. Add button "Add <spell word>".
- Where: spells box.
- Who: owner.
- Systems: `SPELLS` defined for generic, dnd5e, pf2e, daggerheart (domain card: Domain, Level, Recall cost, Type Spell/Ability/Grimoire). coc (Spells), v5 (Rituals), shadowrun (Spells), savage (Powers) fall back to the generic spell fields. pbta, blades, fate have none.
- Phone/tablet: same.
- Anchor: `SPELLS`, embedBox

### Features / Feats / Moves / Stunts / Edges
- What: embedded feature cards ("Add <feature word>").
- Where: features box.
- Who: owner.
- Systems: `FEATS` defined for generic, pf2e, fate. dnd5e (Feats & features), daggerheart (Features), pbta (Moves), blades (Special abilities), v5 (Powers), shadowrun (Qualities), savage (Edges) use the generic definition. coc has none.
- Phone/tablet: same.
- Anchor: `FEATS`

---

## 5. NPC stat blocks (`NPCS[sys]`)

### NPC sheet
- What: stat block for monsters and adversaries; HP/AC quick fields; rolls from the block.
- Where: Library NPCs tab; token right-click "Open NPC sheet".
- Who: GM; players only if shared.
- Systems:

| System | Fields |
|---|---|
| generic | same as the character layout |
| dnd5e | size, type, alignment; Challenge; proficiency bonus; AC, HP, Speed; 6 abilities with rolls; saves; senses and languages; Skills list; Actions list (Hit/Dmg); Traits; reactions; legendary |
| pf2e | Creature; Level -1..25; Traits; Target DC; Perception; AC, HP, Speed; saves; Skills; Strikes; Abilities |
| coc | 6 characteristics; HP; Armor; Damage bonus; Sanity loss; Skills; Attacks; Notes |
| daggerheart | Adversary; tier 1-4; type; Difficulty 12; thresholds; HP slots 5 (1-20); Stress 3; attack modifier; weapon; Experiences; Features |
| pbta | Threat; kind; impulse; Harm dealt 2; Armor; tags; Harm taken clock; Moves |
| blades | faction; Tier / quality 0-6; "Fortune roll (quality)"; Clock |
| v5 | role; Difficulty; Initiative; Health; Dice pools |
| shadowrun | Role; Professional rating 0-6; 8 attributes; Initiative; Condition; Dice pools; Gear |
| savage | "Extra (no Wild Die)"; Pace; Parry; Toughness; 5 attributes; Skills; Attacks; Special abilities |
| fate | Opposition; Aspects; Skills; Stress 3; consequences; Stunts |

- Phone/tablet: same.
- Anchor: `NPCS` ~8900

### Add to NPCs (from SRD)
- What: GM button on an SRD NPC card "Add to NPCs" (context: "Add to your NPCs"), "To board", "To turns" (when a fight is running). Dragging an SRD NPC onto the board or turn window first makes a table NPC (GM only).
- Where: Library > SRD > NPCs.
- Who: GM.
- Systems: dnd5e 334, pf2e 413, daggerheart 129 only.
- Phone/tablet: same.
- Anchor: `srdCard` ~12647, `srdToTable`

---

## 6. Level-up wizards (`LU`, `openLevelUp`)

### Level up (and its renamed versions)
- What: dialog `#luDlg`, heading "<title>: <name>" with stairs-goal icon; placeholder "Getting the rules for this…"; checkbox "Tell the table in the chat" (default checked when shared); Apply and Cancel. Apply writes the sheet, posts "**Name**: <title>!" with bullets, and a toast of the first 3 lines joined by " · ". Failure "The level-up guide couldn't start for this sheet." Escape closes.
- Where: sheet header primary button, labelled by system (Table A "Level-up button"), icon stairs-goal.
- Who: `canEdit`.
- Systems: see Table E.
- Phone/tablet: dialog scrolls.
- Anchor: `openLevelUp` ~9751, `LU_TITLE`, `LU`

### Table E: level-up per system
| System | Title | What happens |
|---|---|---|
| generic | Level up | "Raise a stat by one and note what else changed."; Stat select ("No stat"); text "What else changed (it goes into the notes)"; level +1 |
| dnd5e | Level up | class picker with multiclass; HP average = floor(hd/2)+1+Con, or roll; ASI levels [4,8,12,16,19] (Fighter [4,6,8,12,14,16,19], Rogue [4,8,10,12,16,19]): "Two abilities +1 each", "One ability +2", "A feat instead" (max 20); new SRD class features added; proficiency bonus; hit-dice string |
| pf2e | Level up | HP = class hp + Con; boosts at 5/10/15/20; skill increase on odd levels >=3; feat slots (Class and Skill on even levels, General at 3/7/11/15/19) |
| coc | Development phase | each ticked skill (`sk_*_x`) rolls 1d100; if over the skill or 96+, gains 1d10; rolls go to the chat; none ticked: "No skills are ticked. Tick a skill on the sheet…" and "Nothing to improve"; ticks cleared |
| daggerheart | Level up | thresholds +1; tiers at 2/5/8 give a new Experience at +2 and +1 Proficiency; two advancements; marked traits (`mk_`) |
| pbta | Improve | +1 stat (max +3) or a new move; clears xp |
| blades | Advance | playbook advance (special ability) or attribute advance (dot max 4) |
| v5 | Spend experience | spends `xp`: cost new rating x 5 attributes, x 3 skills; select "What goes up?" with "name: now → now+1 (cost xp)" and "(not enough)"; note "(write your experience on the sheet first)"; "Not enough experience: X costs N"; "Nothing bought" |
| shadowrun | Spend karma | spends `karma`; attribute cost new rating x 5; "Nothing bought" style results (cost detail past dump limit) |
| savage | Advance | advances +1, rank by advances (Novice..Legendary); "Choose one": new Edge; two skills up a die (ones at or below their attribute); one skill up a die (one above); new skill at d4; attribute up a die (max d12) |
| fate | Milestone | Minor / Significant / Major |

### Party level-up
- What: GM dialog `#plDlg` "Level up the party": Characters list (ones in play ticked) and a "Level up" button; posts "**The party levels up!**"; toast "The party levelled up. The chat says what each player picks."
- Where: GM toolkit (party level-up).
- Who: GM.
- Systems (`autoLevel`):

| System | Automatic | Left to players |
|---|---|---|
| dnd5e | main class +1, HP gain, proficiency, hd string, SRD class features | "an Ability Score Improvement or a feat", "a subclass" |
| pf2e | level +1, HP | boosts, skill increase, feats |
| daggerheart | thresholds +1, proficiency at tiers 2/5/8 | "a new Experience at +2", "two advancements", "a domain card of your level or lower" |
| generic | level +1 | nothing |
| coc, pbta, blades, v5, shadowrun, savage, fate | nothing; players told to use the sheet's "<LU_TITLE>" ("<System> has no levels...") | all |

- NPCs: checkbox "Level the NPCs too (n)" works for pf2e (Elite adjustment: level +1, HP by level, +2 to AC, saves, attacks and damage, name prefix "Elite ") and generic (level +1). Other systems: disabled, "NPCs: <System> doesn't level creatures (...)".
- Phone/tablet: same.
- Anchor: `openPartyLevel` ~11155, `autoLevel`, `eliteNpc`

---

## 7. SRD compendium and Library

### Library window
- What: window titled "Library" (icon book-pile) holding every sheet at the table, My books and the SRD. Sources: "This table", "SRD", "My books" (only shown if you have books). Kind tabs by system (`kindLabel`), container `aria-label` "Sheet types".
- Where: bar button "Library" (title "Characters, NPCs, items and classes: link your sheets here", `aria-pressed`); close "Hide the Library". Opens to Characters when no sheet is linked.
- Who: everyone sees their part; GM sees all and can add NPCs, items, classes, etc.
- Systems: tabs hidden for kinds a system lacks; sheets from other systems are hidden with "<n> sheet(s) from other game systems is/are hidden."
- Phone/tablet: floating window fills the page.
- Anchor: `renderLibraryNow` ~12475, `toggleLibrary` ~12679

### Library tab hints
- What: per-tab hint text: char GM "Every player's character. Open one to see or change it, or drag it to the board or the turn order." / player "Your character. Drag it to the board or the turn order."; npc GM "Your NPCs and monsters. Share one to let players open and roll it." / player "NPCs the lobby owner has shared with you."; item "Drag an item onto a character or NPC sheet to give it to them."; others per `kindLabel`; plus " More in the SRD tab above." when SRD exists.
- Where: top of the tab body.
- Who: all.
- Systems: labels by system.
- Phone/tablet: same.
- Anchor: `renderLibraryNow`

### Library card
- What: icon (from `entIcon`: creature words, class words, item words, spell school/domain, origin type), name (clamped 40), link button (chars), sub-line ("Played by …", "Shared with players", "Only you", "Yours to play"), buttons: "Open", Give/Add select, "To board", "To turns" (during a fight), assign select (GM), "Copy" (GM, non-char), "Delete" (two-step "Sure?"). Cards are draggable. Right-click: "Open", "Put on the board", "Add to the turn order", "Export as a file", "Make a copy" (GM), "Delete" (confirm "Click again to delete").
- Where: Library list.
- Who: see Table D; Delete for GM or owner.
- Systems: all.
- Phone/tablet: same.
- Anchor: `renderLibraryNow`, `entIcon` ~12299

### Search and paging
- What: lists over 60 show a search box (placeholder "Search <n>", aria-label "Search the Library"); "Show <n> more" pages of 60; "Nothing matches. Try fewer words."; empty: "Open your sheet from the bar below to create your character." (player Characters) or "Nothing here yet."
- Where: Library.
- Who: all.
- Systems: all.
- Phone/tablet: same.
- Anchor: `renderLibraryNow`

### New or import (Library footer menu)
- What: menu button "New or import" with: "Create a character" (hint "step by step"; characters only), "A blank character sheet", "A new <thing>" (GM, non-character tabs), "Import a file or PDF" (hint ".json, .pdf") or "Import a file" (".json"), "From Foundry or D&D Beyond" (characters, or GM on NPCs), "Import content…" (GM; hint "books, modules, compendiums").
- Where: bottom of the Library.
- Who: GM; players only on the Characters tab.
- Systems: "From Foundry or D&D Beyond" opens for any system but only dnd5e/pf2e/daggerheart can convert (Table C).
- Phone/tablet: same.
- Anchor: `renderLibraryNow` ~12594

### Import a file into the Library (`importToLibrary`)
- What: loads a .json sheet. Non-characters need GM ("Only the lobby owner can add NPCs, items and classes."); a character replaces your existing sheet of that system ("Loaded <name>."), else creates new; sheets of another system toast "Imported. It's a <System> sheet, so it shows when the table plays that system."; errors "That file isn't a Critter VTT sheet.".
- Where: file input from the menu.
- Who: see above.
- Systems: all.
- Phone/tablet: same.
- Anchor: `importToLibrary` ~12672

### Encounter creatures folder
- What: numbered sheets of placed encounters live in a folder "Encounter creatures" (hint "<n> sheets from placed encounters, <n> no longer on the board"); button Show/Hide (aria-expanded); GM button "Remove <n>" (title "Delete the sheets of encounter creatures that are no longer on the board", confirm "Sure?").
- Where: Library NPCs tab.
- Who: GM removes.
- Systems: encounter builder works for dnd5e, pf2e, daggerheart only.
- Phone/tablet: same.
- Anchor: `encIsCopy`, `renderLibraryNow` ~12533

### SRD pane
- What: browse and search the open game content. Search placeholder "Search <n> <kind>"; Category select (aria "Category", option "All"); card name expands to read it (title "Read it"; first 2400 chars); credit line "<credit> Full credits under Table rules › Credits."; messages "Opening the SRD…", "The SRD has no <kind> for <System>.", "The SRD could not be loaded. Check your connection and open the tab again."
- Where: Library > "SRD" (disabled with title "<System> has no open SRD to draw from" for systems without data; otherwise "Open game content for <System>").
- Who: everyone reads; GM copies.
- Systems: Table B.
- Phone/tablet: same.
- Anchor: `renderSrdPane` ~12608, `srdLoad`, `srdIndex`

### SRD card actions
- What: "Add to NPCs" / "Copy to table" (GM; toast "<name> is in the table's Library now."; players: "Only the lobby owner adds to the Library."), "To board", "To turns", Give/Add select for non-NPC kinds, right-click "Read it", "Add to your NPCs"/"Copy to the table", "Put on the board", "Copy the name". Drag the card onto a sheet.
- Where: SRD card.
- Who: as stated.
- Systems: Table B.
- Phone/tablet: same.
- Anchor: `srdCard`, `srdToTable`, `srdRecord`

### My books
- What: imported content kept in this browser (IndexedDB `critter-books`), not on the table. Hint "Kept on this computer only, so they cost the table nothing. Give one to a sheet or copy it to the table and just that one is shared." Search placeholder "Search your <kind>"; Book select ("All books (n)"); "Remove a book…" (confirm "Remove all of <book>?" or "Remove every book for this system?"; toast "Removed <n> entries of <book> from this computer."); "Nothing of this kind in your books."; the same name in the same kind replaces the old one.
- Where: Library > "My books" (title "What you imported, kept on this computer").
- Who: the GM who imported (per browser).
- Systems: per system; stored for dnd5e, pf2e, daggerheart in practice.
- Phone/tablet: same.
- Anchor: `booksDb` ~12351, `renderBooksPane` ~12439

### Move imports to My books
- What: warning box when the GM has 20 or more imported entries on the table; "Move <n> to My books": copies to this computer, then deletes them from the table 10 at a time ("Copying to this computer…", "Moving <n> of <n>…"; toast "Moved <n> entries to My books on this computer. Players no longer download them."). Entries on the board or in turns are left.
- Where: top of Library, GM only.
- Who: GM.
- Systems: all with imported entries.
- Phone/tablet: same.
- Anchor: `moveImportedToBooks` ~12415

### Add to the turn order
- What: puts a character or NPC into initiative: rolls (system initiative expression), takes a fixed value, or adds with none. Players: toast "Initiative opens when the lobby owner starts a fight." if none active.
- Where: Library "To turns", sheet gear menu, context menu.
- Who: GM, or owner of the sheet.
- Systems: initiative per system (`initForData`).
- Phone/tablet: same.
- Anchor: `addEntToTurns` ~12684

---

## 8. Tokens from sheets

### Put a token on the board
- What: `placeToken(entId, sx, sy)`: snaps to the grid, radius half a square; colour is the owner's profile colour (NPC #8d939e, default #c9a45c). A character has one token (placing again moves it); an NPC can field a crowd. Undo supported.
- Where: Library "To board", sheet gear menu "Put a token on the board", context "Put on the board", drag a card onto the board.
- Who: GM or owner.
- Systems: all.
- Phone/tablet: same.
- Anchor: `placeToken`, `wireBoardDrop`

### Your token button
- What: toolbar `#tokBtn`: drag to place your linked character's token, or click to place in the middle. Title "Your token: <name>. Drag it onto the board, or click to place it in the middle." / "No character sheet is linked, so there's no token to place. Link one in the Library." Toasts "<name> is on the board.", "Link a character sheet first. Click the link symbol on one of your characters."
- Where: board toolbar.
- Who: players, GM.
- Systems: all.
- Phone/tablet: same.
- Anchor: ~9964

### Token right-click menu
- What: `#tokMenu`: "Open NPC sheet"/"Open character sheet"; "Roll initiative"; "Target"/"Stop targeting" (hint "Your next roll can be applied to this token"; key T; disabled on phone `MOB.on`); group items "Select <group>", "Roll group initiative", "Ungroup" (GM); follow items "Party follows …" (GM) / "Follow…" (player), "Walk behind…", "Stop following" (hint "Followers walk the path the leader walked, in marching order. Moving a follower by hand ends its following."); marching-order list with drag grip (title "Drag to change the marching order, or use the arrow keys") and "Stop <name> following"; "Conditions"; "Aura or light" (Kind "Aura (lights up tokens inside)" / "Light (shines through fog)", radius 0.5-30 squares, colour, Remove; defaults aura 2 squares #5aa2ff, light #ffd27a); elevation buttons "Lower this token by one square" / "Raise this token by one square" with "Ground level" / "↑ n" / "↓ n"; "Hide from players"/"Show to players" (GM); "Remove from the board" (hint "The sheet stays in the Library"); "This token belongs to someone else." when nothing applies.
- Where: right-click or long-press a token.
- Who: by ownership; GM all.
- Systems: all; the sheet-linked items need a sheet.
- Phone/tablet: Target (T) not available.
- Anchor: `openTokMenu`

### Dropping things on the board
- What: .dd2vtt/.uvtt/.df2vtt files (GM; otherwise "Only .dd2vtt/.uvtt/.df2vtt maps can be dropped here."); a character or NPC places a token; an SRD NPC (GM) becomes a table NPC first; the turn window accepts characters and NPCs (GM, or owner's own); a chat roll dragged onto a token applies the total as damage.
- Where: board, `#turnWin`.
- Who: as stated.
- Systems: all.
- Phone/tablet: touch drag may not work; use buttons.
- Anchor: `wireBoardDrop`

---

## 9. Importing and exporting sheets

### Export as a file
- What: downloads `critter-<sys>-<kind>-<slug>.json` (`{critter:'entity', version:1, ...}`); fallback `showTextExport`.
- Where: sheet gear menu "Export as a file"; Library card right-click.
- Who: anyone who can see the sheet.
- Systems: all.
- Phone/tablet: same.
- Anchor: `exportEnt`

### Import a file into a sheet
- What: `importIntoEnt`; errors "That file is <kind>, not <kind>.", "That sheet is for X."; a character file may load into an NPC sheet. Limits: JSON 12 MB ("That file is too big to be a sheet."), PDF 30 MB ("That PDF is over 30 MB, too big to read here."), "That file isn't a Critter VTT sheet.", "PDFs can be loaded into character sheets only." Accepts `critter`/`critboard` = 'entity' or 'character-sheet' (old files still load).
- Where: sheet gear menu, Library menu.
- Who: editors.
- Systems: all (same system only).
- Phone/tablet: same.
- Anchor: `readJsonFile`, `importIntoEnt`, `entFromFile`

### From Foundry or D&D Beyond (Bring in a character)
- What: dialog `#fImport`, heading "Bring in a character"; button "Choose a .json file"; textarea placeholder "Or paste a D&D Beyond link, or the exported JSON" (aria "D&D Beyond link or JSON"); Import and Cancel. D&D Beyond is fetched from `character-service.dndbeyond.com/character/v5/character/<id>`; the character must be public; button shows "Fetching…". Success "Brought <name> in from <Foundry VTT|D&D Beyond>. Check the numbers on the sheet." Errors: "That isn't a Foundry actor, a D&D Beyond character, or a Critter VTT sheet.", "That text isn't complete JSON. Copy all of it.", "Paste a D&D Beyond character link, like dndbeyond.com/characters/12345678.", "D&D Beyond won't share that character. Make it public, or save its JSON and pick the file.", "That character is for X; this sheet is Y." A non-GM importing an NPC gets a character.
- Where: sheet gear menu; Library menu.
- Who: editors; NPC import GM.
- Systems: see Table C. Conversion detail:

| Source | Brings in |
|---|---|
| Foundry dnd5e (`fromFoundry5e`) | abilities, saves, skills, HP, AC, speed, class level, hd, race, background, alignment, xp, traits, attacks from weapons (max 20), per-kind lists (max 200), spell ability, slots 1-9 with spent, currency cp/sp/ep/gp/pp |
| Foundry daggerheart (`fromFoundryDh`) | traits, level, class, subclass, heritage, HP/Stress marked slots (1-12), Hope (max 6), Evasion, armor, thresholds, Experiences (max 12), weapons (max 12), domain cards, gold as handfuls/bags/chests |
| Foundry pf2e (`fromFoundryPf2e`) | level, class, ancestry+heritage, background, ability mods, HP, AC, saves, perception, key ability, skill ranks, strikes, weapon and armour proficiency |
| D&D Beyond (`fromDdb`, dnd5e) | stats with bonus/override, proficiency, saves, skills (expertise 2), HP, AC from worn armour, speed, attacks (max 20), inventory (max 200), spells (max 200), feats/features/racial traits (max 120), classes, origins, spell ability, currency |

- Phone/tablet: same.
- Anchor: `openForeignImport`, `foreignSheet`, `fromDdb`, `enrichImport`

### Fillable PDF import (Fill from PDF)
- What: reads form fields of a character-sheet PDF using pdf.js (loaded from cdnjs 3.11.174), matches them to the sheet, shows a review window "Fill from PDF" (`aria-label` "Fill a sheet from a PDF"). Table: Sheet / Value / From the PDF; each value editable; PDF field select per row; "Show every sheet field"; "Fill" target select (aria "Sheet to fill", options each editable char plus "A new character"); optional checkbox "Add the <n> unmatched field(s) to <notes label>"; "Fill the sheet"/"Cancel". Hint: "<file>: <n> filled field(s) found, <n> matched to the <System> sheet. Check the values and fix where they come from, then fill the sheet. Clear a value to skip it." Remembers matches per system (`tt.pdfmap.<sys>`). Toasts "Reading the PDF…", "Filled <name> from the PDF.", errors "That PDF is password protected. Save an unlocked copy and try again.", "Couldn't load the PDF reader. Check your connection and try again.", "Couldn't read that PDF." No form fields: "<file> has no form fields to read." + "It may be a flat or scanned sheet. Those need text recognition, which this import doesn't do yet. Type the values into the sheet instead, or use the fillable version of the sheet from the publisher." Tries up to 40 pages for annotations.
- Where: Library "Import a file or PDF", sheet gear menu (characters).
- Who: GM or the sheet's owner.
- Systems: all 11 have a field map (`PDFMAP`); notes target per system (`PDF_NOTES`: generic Notes, dnd5e Features & traits, pf2e Feats & features, coc Backstory, daggerheart Features, pbta Gear, blades Notes, ...). dnd5e extras: derives proficiency from printed bonuses, splits damage "1d8 piercing" into dice and type, folds coins, languages and spellcasting text into Equipment/Features. Row counts: attacks 3 (dnd5e), strikes 4 (pf2e), weapons 4 (coc, daggerheart, shadowrun, savage), experiences 5, skills rows 10 (shadowrun) and 12 (savage).
- Phone/tablet: floating window.
- Anchor: `PDFMAP` ~11962, `pdfImport` ~12162, `pdfReview` ~12176, `readPdfFields`

### Foundry packs and content importer
- What: dialog `#cImport` "Import content" (icon open-book). Buttons "Choose files" (.zip, .json, .db, .ldb, .log, .sst), "Choose a folder", System select (dnd5e, pf2e, daggerheart only); files can be dropped. Pack reading: .zip, LevelDB (.ldb/.sst/.log), NeDB .db, one document per .json. Preview grouped by kind (item, spell, feat, class, origin, npc, char; max 1500 per group) with checkboxes and "already in the Library" counts; "Skip what the Library already has (same name)". Destination radios "My books, on this computer" (default, saved `tt.impDest`) or "This table's Library" (characters always go to the table). Main button "Add N to the Library" / "Add to the Library"; while busy, close reads "Still importing: close anyway?". Done "Added to My books" or "Added to the Library". Error "Nothing for X was found in that. Is it the right system?". Writes 8 at a time with a 120 ms pause.
- Where: Library > "New or import" > "Import content…". GM only (toast "Only the lobby owner adds content to the Library.").
- Who: GM.
- Systems: dnd5e, pf2e, daggerheart only (`PK_SYS`, `foundryNpc`).
- Phone/tablet: same.
- Anchor: `openContentImport` ~10920, `pkCollect`, `bulkAddEnts`

### Content from D&D Beyond through Homebase
- What: section "From D&D Beyond, through your Homebase" in the importer. Needs Homebase (`hbx.ddb`) and an open lobby. Fields: password-type "CobaltSession cookie value", "Campaign id (optional, for shared books)", checkboxes Items, Spells, Monsters, filter "Only monsters named… (optional)", button "Get my content". Loads lookup tables, spells per class (14 classes), monsters 100 per page up to 6000; monsters from books the account does not own are left out. Cookie is sent to Homebase `POST /ddb`, exchanged for a 4-minute token, never logged or stored.
- Where: Import content dialog.
- Who: GM.
- Systems: dnd5e only.
- Phone/tablet: same.
- Anchor: `openContentImport`, `ddbContent`, `ddbMonster`

### Loader overlay
- What: progress overlay `#crLoad` (dialog, aria-modal): logo, title, bar (indeterminate without a fraction), line, rotating "Rule tip · <System name>" (every 9000 ms, random order, per-system tips with generic fallback) and button "Show the details" (sends the loader to the background). Appears only if a load takes more than 350 ms and stays at least 900 ms. Import status panel: "Ready to import", log capped at 800 lines ("Log: N lines"), time ("took X" / "after X"), states idle, busy, ok, bad ("Stopped").
- Where: during imports, moves to My books.
- Who: GM.
- Systems: tip text per system.
- Phone/tablet: same.
- Anchor: `loaderShow` ~10734-10882, `RULE_TIPS`, `ciProgress`

---

## 10. Character creator (`openCreator`, `CR[sys]`)

### Create a character (dialog)
- What: dialog `#crDlg` "Create a character · <System name>" (icon compass); step chips ("1. Race" etc., future steps disabled) plus "Done"; body; error line; summary line; buttons Cancel, Back, Next; final step "Create the character" (or "Replace the sheet" when started from a sheet; "This replaces everything on <name>."); the review lists the built sheet before you confirm. Escape closes. Start text "Getting the rules…"; failures "The creator couldn't start for this system.", "This step couldn't be drawn.", "Something in the choices didn't fit. Go back and check them." Result opens the new sheet; toast "<name> is ready." The sheet is linked if you had none.
- Where: Library > "New or import" > "Create a character" (hint "step by step"); sheet gear menu "Character creator" (hint "Start this sheet over, step by step").
- Who: GM, players (own sheet).
- Systems: Table F.
- Phone/tablet: scrolls; same steps.
- Anchor: `openCreator` ~11853

### Table F: creator steps per system
| System | Steps | Rules enforced |
|---|---|---|
| generic | Concept (name, concept, class from Library if any), Stats (name and modifier; starts Strength, Agility, Wits at 0) | none |
| dnd5e | Race (subrace; Half-Elf "Two more abilities +1"), Class (level-1 subclass for Cleric "Divine Domain", Sorcerer "Sorcerous Origin", Warlock "Otherworldly Patron"), Ability scores (Standard array 15,14,13,12,10,8; Point buy 27 points, 8 to 15; Roll 4d6 drop lowest, "Roll the scores"/"Roll again"), Background (or "My own background": name plus two skills), Who are you? (name, alignment, traits, ideals, bonds, flaws), Skills (class choose N, plus Half-Elf Skill Versatility), Equipment (armor, shield, up to 4 weapons, pack; AC badge and warnings), Spells (casters only: Bard, Cleric, Druid, Sorcerer, Warlock, Wizard; cantrips + 1st level; prepared count = mod+1) | HP = hit die + Con; hd "1d<hd>"; speed 30 ft; equips armor, shield, first 2 weapons; slotmax1 2 (Warlock 1) |
| pf2e | Ancestry (heritage, boosts, "Use two free boosts instead"), Background (one of two boosts, one free, different), Class (key attribute), Attributes (four free boosts, none above +4), Skills (class number + Int modifier), Feats (ancestry feat; class feat for Fighter, Monk, Ranger, Rogue), Equipment (15 gp; armor, shield "+2 AC when raised", up to 3 weapons), Spells (Bard, Cleric, Druid, Sorcerer, Wizard) | HP = ancestry hp + class hp + Con; level 1; trained skills at rank 2 |
| coc | Characteristics (roll: STR, CON, DEX, APP, POW 3d6 x 5; SIZ, INT, EDU (2d6+6) x 5; Luck 3d6 x 5; "Roll them"/"Roll again"; Age 15-90), Occupation (Library list or write your own; skill points formula EDU x 4, EDU x 2 + DEX/STR/APP/POW x 2; "Spend occupation points" max 99 per skill), Personal interests (INT x 2), Details (name, backstory) | derived HP, MP, Sanity, Move 7/8/9; note "Older investigators adjust characteristics by age (see the rulebook) before going on." (not automated) |
| daggerheart | Class (and subclass), Heritage (ancestry and community), Traits (+2,+1,+1,+0,+0,-1 once each), Equipment (Tier 1 primary and secondary weapon, armor; potion Minor Health or Stamina; torch, rope, supplies, a handful of gold), Experiences (two, +2), Domain cards (two level 1 from the class's domains), Details (name, pronouns, background) | Evasion = class + armor + ancestry; HP/Stress slot bonuses from ancestry |
| pbta | Playbook (Library list or free name), Stats (pick a stat line: `2 1 1 0 -1`, `2 1 0 0 0`, `1 1 1 0 -1`, `2 2 0 -1 -1`, assign), Details (name, look) | must match the chosen line |
| blades | Playbook, Heritage (heritage, background, vice), Action dots (playbook start plus four more, none above 2), Special ability, Details (name, alias, look) | starts coin 2, stash 0 |
| fate | Aspects (name, high concept, trouble, 3 aspects), Skills (pyramid 1/2/3/4), Stunts (three) | Refresh 3, fate points 3, stress boxes from Physique/Will |
| v5 | Clan, Attributes (one 4, three 3, four 2, one 1), Skills (Jack of all trades 3,2x8,1x10; Balanced 3x3,2x4,1x7; Specialist 4,3x3,2x3,1x3), Disciplines (two dots + one dot; Caitiff any; Thin-blood alchemy), Predator type, Generation (Childer 14th-16th BP 0; Neonate 12th-13th BP 1; Ancilla 10th-11th BP 2), Details (name, concept, sire) | humanity 7; Health = Stamina+3; Willpower = Composure+Resolve |
| shadowrun | Priorities (A-E once each across Metatype, Attributes, Magic/Resonance, Skills, Resources), Metatype (Human, Elf, Dwarf, Ork, Troll by priority; special points), Attributes (24/20/16/14/12 points; one at max; Edge), Skills (46/36/28/22/18 points, up to 6), Details (street name, role) | nuyen by resources priority (450000 ... 6000) |
| savage | Concept (name, concept, ancestry), Hindrances (up to 4 points, spend 2 per attribute step or Edge, 1 per skill point), Attributes (5 steps from d4), Skills (12 points; step 1 up to linked attribute, 2 above), Edges (one free for humans) | rank Novice, bennies 3, pace 6, gear "$500" |

- Anchor: `CR.dnd5e` ~11250, `CR.pf2e`, `CR.daggerheart` 11485, `CR.coc` 11559, `CR.blades` 11600, `CR.fate` 11635, `CR.v5` 11668, `CR.shadowrun` 11722, `CR.savage` 11773, `CR.pbta` 11813, `CR.generic` 11839

---

## 11. Floating windows (shared by sheets, Library, PDF review)

### Floating window frame
- What: details are covered in the p3 audit part (`makeFloating` ~12701): drag by header, resize from corner grip, double-click header resets, remembered per window as `tt.win.<key>`, clicked window comes to the front, off on phone.
- Where: header (title "Drag to move, drag the corner to resize. Double-click to put it back."), grip (title "Drag to resize").
- Who: everyone.
- Systems: all.
- Phone/tablet: no drag or resize.
- Anchor: `makeFloating` ~12701

### Pop out into its own window
- What: Document Picture-in-Picture (one at a time) or a popup window; title text "<window> · Critter VTT"; closing the popup puts the window back.
- Where: `.popbtn`; title "Pop out into its own window" / "Put it back into the table". Fail toast "Windows can't pop out here. Move and resize it instead."
- Who: everyone.
- Systems: all.
- Phone/tablet: usually unavailable.
- Anchor: `popOut` ~12759, `popIn` ~12782

---

## Found while auditing

1. Gear maths covers only dnd5e, pf2e, daggerheart (`gearMatters`/`applyGear`/`normalizeItem` ~8172). On the other eight systems "Equipped" changes nothing, and the "Equip it and the sheet's defenses change with it." hint is not shown there (checked in the inconsistency report).
2. `ITEMS.pbta.fields` has no `kind` field, so the Library card and `entIcon` item fallback have only name words to work with.
3. `FEATS` is defined only for generic, pf2e, fate. dnd5e, daggerheart, pbta, blades, v5, shadowrun, savage show a features box (Feats & features, Moves, Special abilities, Powers, Qualities, Edges). That they use the generic fields, and the same for `SPELLS` in coc, v5, shadowrun and savage, could not be confirmed in the follow-up check, so treat it as unverified. Writers should not describe system-specific card fields for these.
4. `SHEETS.pf2e` has no spell-slot or focus-point tracking although the spell header exists (`spellHeader`).
5. pbta stat range is -3..4 on the sheet, creator offers -1..3, level-up caps +3; inconsistent.
6. Dead code: `foundryItem` has `(ty === 'trinket' ... ? 0 : 0)` (always 0); `fromFoundryDh` has `void feats`.
7. `openContentImport`: `toBooks ? list.filter(...) : list.filter(...)` returns the same on both branches (no-op ternary, ~10990).
8. Importers: content importer, Foundry packs and Foundry NPC conversion only dnd5e/pf2e/daggerheart; D&D Beyond content path dnd5e only; the Library's "From Foundry or D&D Beyond" menu item is shown in every system yet imports only those three. The gear menu wording differs per system ("From Foundry or D&D Beyond" only on dnd5e, "From Foundry VTT" on pf2e/daggerheart), but D&D Beyond is not available for pf2e.
9. `autoLevel` (party level-up) does nothing automatic for 7 systems (coc, pbta, blades, v5, shadowrun, savage, fate). The dialog says these have no levels, so this is explained in the app.
10. NPC levelling in party level-up exists only for pf2e and generic; other systems disabled with the "doesn't level creatures" message.
11. `eliteNpc` adds a flat "+2" text to damage strings rather than altering dice (string concatenation, may produce odd text such as "1d8+3+2").
12. Two different messages for PDF on non-characters: `readJsonFile` "PDFs can be loaded into character sheets only." vs `pdfImport` "PDFs fill character sheets. NPCs, items and classes load from Critter VTT .json files."
13. PDF reading loads pdf.js from `cdnjs.cloudflare.com` at run time (not bundled). The desktop app offline or behind a blocker shows "Couldn't load the PDF reader. Check your connection and try again."; undocumented dependency (also against the "offline" claim of `sw.js`). Scanned PDFs are not supported (no OCR).
14. Target key T is disabled on phone/tablet (`MOB.on`), no touch alternative besides the token menu "Target" item.
15. Inconsistent labels: Library card button "Copy" vs context menu "Make a copy"; "To board" vs "Put on the board"; "Delete" confirms with "Sure?" on the card but "Click again to delete" in the context menu; SRD card "Add to NPCs"/"Copy to table" vs context "Add to your NPCs"/"Copy to the table".
16. My books "Remove a book…" removes every book of the system (all kinds, not only the open tab) when "All books" is selected; the confirm text is "Remove every book for this system?". The button label does not say that.
17. `openLevelUp` reads globals `mode` and `S.rules.sys` instead of the sheet's own system when deciding defaults (~9751); a sheet from a different system than the table would use table state for the chat checkbox default.
18. v5 NPC uses the key `initv` for Initiative while other systems use `init`; `SHEETS.dnd5e` Death save roll text is the code 'ds' (`rollSheet` special case). Both are internal but surface in saved .json files.
19. Creator vs sheet defaults differ: blades creator starts Coin 2 while the sheet's Coin track is 4 boxes; fate creator sets "fate points 3" while the sheet maximum is 10 and Refresh 3; savage creator gives bennies 3 while the sheet has 5 boxes (may be intentional: starting vs maximum).
20. coc creator does not apply age adjustments (text only: "Older investigators adjust characteristics by age (see the rulebook) before going on."), and Luck is rolled in the Characteristics step but not editable afterwards in the creator.
21. v5 creator writes disciplines as free text (`disciplines` string), not as structured dots the sheet's Disciplines list could roll; shadowrun creator produces only skills and attributes (no qualities, gear, contacts).
22. dnd5e creator sets slotmax1 2 (Warlock 1) only; no higher-level slots, no spell preparation tracking beyond count.
23. `ensureBaseChar` comment says spectators are skipped; players who join later as spectators and then change role get a sheet only after the next load (not verified).
24. Level-up for shadowrun and v5 costs are in code past the 250-character read limit of this audit; the writer should confirm the exact cost table (new rating x 5 attributes noted; skills, specialisations and qualities not read).
25. Foundry pack reading handles `.json` one document per file; a single JSON array of many documents is not documented (not verified).
26. Windows pop-out: only one Document Picture-in-Picture window at once; further ones fall back to plain popups.
27. Sheet limits (120 array items, 4000 characters per string) silently truncate large imports (D&D Beyond inventory 200 / spells 200 are cut to 120 by `cleanSheet`; the importer limits say 200). Inconsistent caps.
28. SRD `index.json` lists dnd5e SRD 5.2 for XP budgets only (no SRD 5.2 content in the Library); daggerheart has no features tab, fate has stunts only; the OGL text section of Credits is empty (known pending item).

---

# Part: Audit part 3: scenes, saves, map, tokens in play

Source: `crittervtt/crittervtt.html`, ranges 12697-15294 and 17249-18786. Line numbers approximate (grep the symbol).

## Floating windows

### Floating windows
- What: every tool window (GM tools, sheets, notes, etc.) is a draggable, resizable panel. Drag by the title bar, resize by the corner grip. Window never shrinks below its content. Clicking a window brings it to the front.
- Where: header `.fwhead` (title "Drag to move, drag the corner to resize. Double-click to put it back."); grip `.fwgrip` (title "Drag to resize"); double-click the header resets position and size. Position and size are remembered per window (`tt.win.<key>`).
- Who: everyone, per computer.
- Systems: all.
- Phone/tablet: on phone (`phone.matches`) drag and resize are off and windows fill the page. Headers 300 px wide or less fold their buttons into a menu button (title "This window's buttons").
- Anchor: `makeFloating` ~12701, `foldHead`

### Pop out into its own window
- What: moves a window out of the page, using Document Picture-in-Picture where available, else a popup window.
- Where: `.popbtn` in the window header; title "Pop out into its own window" / "Put it back into the table".
- Who: everyone.
- Systems: all.
- Phone/tablet: same (usually unsupported). Toast when not possible: "Windows can't pop out here. Move and resize it instead."
- Anchor: `makeFloating` ~12701

## Shared table state

### Shared table state (what is kept in the lobby)
- What: small lobby docs the whole table shares: `state/tracks` (fear 0-12, clocks up to 16), `state/turns`, `state/fx`, `state/fog`, `state/tables`, `state/music`, `state/shop`, `state/purse`, `state/shopstock`, `state/gmdone`, plus `scenes`, `sessions`, `turns/<id>`. Solo play keeps the same in `tt.state`.
- Where: no UI of its own. Players get a toast when a fight starts: "The lobby owner started a fight. Roll or join the turn order."
- Who: writes by owner/co-owner for GM docs; anyone with the code can write lobby docs (casual security model).
- Systems: all.
- Phone/tablet: same.
- Anchor: `stateWrite` ~12799

## Screen effects

### Effects (screen effects tab)
- What: full-screen looks that everyone at the table sees: Blur, Glitch, Rain, Haze, Fire. Each is Off / Light / Strong (0 / 1 / 2).
- Where: GM tools > Effects tab. Names and icons: Blur (semi-closed-eye), Glitch (tv), Rain (raining), Haze (fog), Fire (flame). Button "Turn all effects off". Hint "Everyone at the table sees these." Rain draws 260 or 700 drops; Fire 70 or 160 embers; Blur 2 px or 5 px.
- Who: GM and co-owner set them; every player sees them. Each person can switch them off for themselves in Look > Accessibility ("Hide screen effects on my screen", `nofx`). Reduced motion slows them.
- Systems: all.
- Phone/tablet: same.
- Anchor: `FX_LIST` ~12863

## GM tools window

### GM tools
- What: the host's control window with tabs. Tab choice is remembered (`tt.dmTab`).
- Where: section aria-label "GM tools" (header icon wizard-staff); opened from the Critter VTT menu ("GM tools") or the GM button; close button aria-label "Hide the GM tools". Tabs: Effects, Map, Groups, Tools, Camp, Players, and a "Table rules" button (title "System, crits and backups").
- Who: lobby owner and co-owners. Solo: you are the GM.
- Systems: all (Encounter and loot range lists change by system, see Random tables).
- Phone/tablet: same, full-page window.
- Anchor: `toggleGmWin` / `renderDmPop` ~12974

### GM tools > Map tab (scenes, builder, fog, grid)
- What: one place for the scene's settings.
- Where, sections:
  - "Scenes": "Scene settings", "Open the Scenes panel".
  - "Scene builder": "Open the scene builder" / "Leave the scene builder"; toggle "Scene is dark" / "Scene is lit".
  - "Fog of war": "Fog is on" / "Fog is off" toggle; "Reveal" (title "Drag a rectangle to uncover the map"); "Hide" (title "Drag a rectangle to cover the map again (stays hidden even from characters who could see it)"); "Cover everything"; "Reveal everything".
  - Checkbox "Each player sees what their characters see".
  - Number "Sight range in squares" (0-200, 0 = no limit; label "Sight range in the light (squares, 0 = no limit)").
  - Looks: segments "Colour" / "Greyed map"; colour input (title "Fog colour"); range 20-100 (title "Fog strength").
  - "See as players" / "Seeing as players" (title "Shows you the darkness and fog the way players see them, through your own tokens").
  - "GM layer" checkbox, see GM layer.
  - "Map grid": "Align the grid to the map", "Reset the grid alignment".
- Who: host only.
- Systems: all.
- Phone/tablet: same.
- Anchor: `renderDmPop` ~12974

### GM tools > Tools tab
- What: content, damage setting, autosaves, random tables, and extra windows.
- Where, sections:
  - "Content and characters": "Import content…", "Level up the party…".
  - "Applying damage": checkbox "Players apply their own damage to monsters" (`S.monsterDmg`; lobby doc `dmg:{mon}`, or `tt.monsterDmg` solo).
  - "Autosaves": "Rewind the table…".
  - "Random tables": Encounter, Roll loot, Name, Weather, custom tables, "Post to the table". "Your own tables" editor: name max 40, hint "One entry per line. [[1d6]] rolls dice inside an entry.", button "Save the table".
  - "More": Encounter builder, Party (coins icon), Handouts, Cards (card-ace-spades).
- Who: host only.
- Systems: Encounter range select: dnd5e "up to CR 1/2 ... 20"; pf2e "around level 1-12"; daggerheart "Tier 1-4"; other systems "any". Roll loot: dnd5e by rarity, pf2e "up to level N", others any.
- Phone/tablet: same.
- Anchor: `renderDmPop` ~12974

### Table rules (button in GM tools)
- What: opens the rules dialog (system, crits, backups).
- Where: GM tools header button "Table rules", title "System, crits and backups".
- Who: whoever can open GM tools (see Found).
- Systems: all.
- Phone/tablet: same.
- Anchor: `renderDmPop`

## Enemy groups

### Groups tab ("Enemy groups")
- What: tie several tokens together so they move and roll initiative as one.
- Where: GM tools > Groups. Select tokens (rectangle or lasso), then button "Group N tokens" / "Group selected". Group name max 30; placeholder is the common name plus "s", or "Group name". Per group: "Select", "Initiative", "Ungroup". Empty state "No groups on the board yet." Token right-click menu: "Select <group>", "Roll group initiative" (title "One roll for the whole group"), "Ungroup" (title "The tokens stay where they are").
- Who: GM (grouping, initiative, ungroup).
- Systems: all. Group initiative entry is `grp_<id>`, named "<name> (count)", uses the first token's sheet initiative rule, and starts the fight if the GM has not.
- Phone/tablet: same.
- Anchor: Groups tab in `renderDmPop`; `groupInitiative` ~12186 (per AGENTS)

## Players set up by the lobby owner

### Players (owner-defined players)
- What: the owner defines up to 40 players (name max 24); people pick a seat and claim it.
- Where: GM tools > Players tab. "Add a player" with input "New player's name". Per player: name field, role select, "Free it" (if taken), password field (placeholder "Password (optional)" / "New password") with buttons "Set" / "Change" / "No password", and "Remove" (second click "Remove for good?"). Status: "That's you" / "Taken · at the table" / "Taken · away" / "Free". Removing returns the player's sheets to the GM.
- Who: lobby owner (and co-owners via the same window). Roles: co-owner, player, spectator. Role toasts: "can now use every GM tool" / "can now only watch" / "is a player again".
- Systems: all.
- Phone/tablet: same.
- Anchor: `renderPlayersTab` ~13094, `setRole`, `PL_MAX`

### Player passwords
- What: optional per-player password, hashed sha256 of `critboard-player:<pid>:<pw>` (legacy prefix, intentional). The hint says they are not real security.
- Where: Players tab; picker shows a padlock.
- Who: set by owner, entered by the person claiming.
- Systems: all.
- Phone/tablet: same.
- Anchor: Players tab

### Who are you playing? (player picker)
- What: dialog to claim or leave a seat.
- Where: dialog "Who are you playing?" (icon id-card); header button `#playerBtn`: owner sees "Players (N)" (title "Set up the players people can pick"); others see their player name or "Watching: pick a player". Buttons per player; "Just watch" / "Close" / "Stop playing and watch". Status labels "You" / "At the table now" / "Co-owner" / "Watches". Take-over confirm "Someone is playing X right now. Take over?". Errors "That password doesn't match." / "That player is gone. Pick another." Auto-prompt about 2.5 s after joining; the last-used free player without a password is claimed automatically. Toast "Someone else took X." when a seat is lost. Menu entries "Switch player" / "Pick a player".
- Who: everyone except spectators who choose to just watch.
- Systems: all.
- Phone/tablet: same.
- Anchor: picker ~13094-13255

### Players migration
- What: old tables whose people have no player entries get them made automatically. Toast "Everyone who played here is now a player in the Players list (N)."
- Anchor: `migratePlayers`

### Player portraits
- What: players carry a portrait. If the whole list passes 500000 characters, portraits are dropped with the toast "Some player portraits were too large to keep; those players use their icon."
- Anchor: Players code ~13094

## Lobby menu

### Lobby menu (code, players, settings)
- What: shows the lobby code (blurred until clicked) and table settings.
- Where: Critter VTT menu > "Lobby" (hint "Code, players, settings"). "Copy" (title "Copy the code without showing it"); "Share" (title "Send the code and a link to the table, with WhatsApp, Signal, Messages…", shown only where the browser can share); "Set up the players (N)" (owner); "Switch player" / "Pick a player" (others); checkbox "Show how long the session has run" (`tt.sessTimer`); "Leave lobby" (exit-door icon). Outside a lobby: "Find a table".
- Who: everyone in a lobby; solo has no lobby code.
- Systems: all.
- Phone/tablet: same.
- Anchor: `renderLobbyPop` ~13255

## Sheet pictures

### Sheet picture (portrait)
- What: choose a picture for a sheet; placed in a circle; used on tokens and in chat roll cards.
- Where: button on the sheet, title "Choose a picture for this sheet"; dialog "Place the portrait"; button "Remove the picture". Toast "That picture could not be read." Stored as a 256 px `img` plus a 64 px `imgT` thumbnail (webp or jpeg); source up to 25 MB.
- Who: whoever can edit the sheet.
- Systems: all.
- Phone/tablet: same.
- Anchor: `portraitBox` ~13383; also `campArtBox`, `rollAsEnt`, `entryFace`

## Who plays what

### Played by
- What: the GM assigns a sheet to a player. The handed-over character's tokens take the new player's colour and `pu`.
- Where: sheet dropdown "Played by <name>" (aria-label "Who plays <name>", title "Who plays this sheet: they can open, change and roll it"). Toast "<name> is now played by …".
- Who: GM only.
- Systems: all.
- Phone/tablet: same.
- Anchor: `assignSelect` ~13415

## Scenes

### Scenes (model and limits)
- What: a lobby holds up to 24 scenes (toast "A lobby holds up to 24 scenes."); names max 30; "Main" cannot be deleted; the live scene cannot be deleted. Players always see the live scene (`S.live`); the GM can work in another one. Duplicate copies shapes (not cards), fog and background, and names it "(copy)". Per-scene settings: table cloth (colour, grid), token movement, grid align. Undo (Ctrl+Z) covers new, rename, move, delete, duplicate. Backgrounds live in `scenes/<id>` and `scenebg/<id>_<i>` chunks (up to 12), or `tt.scenebg.<id>` solo.
- Where: toasts "New scene. Only you see it until you reveal it.", "Back with the players in X.", "You're working in X. The players still see Y."
- Who: GM and co-owners.
- Systems: all.
- Phone/tablet: same.
- Anchor: ~13444, `joinScene`, `setView`, `setScenes`

### Scene reveal transitions
- What: how a scene appears to players when the GM reveals it.
- Where: names: "Fade to black" (fade, default), "Curtain call" (curtain), "Fiery swoop" (fire), "Straight cut" (cut). Saved in `tt.sceneTx`. Players see a scene name plaque; sound effects play at dice volume. Reduced motion shortens non-cut transitions to fades; a hidden tab just cuts. Safety timeout 15 s plus the duration. Card button "Reveal" (title "Show X to everyone with: <transition>").
- Preview bar `#revealBar` (label "Scene preview"): "Only you see <scene> · players see <live>", a transition select, "Reveal to everyone" / "Revealing…", "Back to the players".
- Who: GM.
- Systems: all.
- Phone/tablet: same.
- Anchor: `TX_LIST` ~13619

### Scenes dock
- What: a strip of scene cards for switching, revealing, reordering.
- Where: toggled by `#scenesBtn`; aria-label "Scenes", header icon theater-curtains, close aria-label "Close the scenes"; open state in `tt.scenesOpen`. Cards: live thumbnail (400x225, refreshed about every 1200 ms), badges "Live" / "You" / "Fog", title (double-click to rename, title "Double-click to rename"). Thumbnail title: "You are here" / "Go back to the players" / "Work in this scene (the players stay where they are)". Drag cards to reorder. "⋯" menu (aria-label "More for X"): "Settings" (title "Table colour, background and token movement for this scene"), "Rename", "Duplicate", "Move up", "Move down". Trash: confirm "Delete X?" with "Delete" / "Keep" (title "Undo (Ctrl+Z) brings it back"). Blocked messages: "Main is where every table starts, so it stays: rename it, or clear what's on it" and "The players are looking at this scene: reveal another one first, then delete this one". Footer: "+ New scene", "Import map" (treasure-map icon; title "A Universal VTT map (.dd2vtt, .uvtt, .df2vtt) becomes a new scene with its walls, doors and lights"), "Encounter" (title "Build an encounter for this scene"), "Reveal with" select.
- Who: GM and co-owners only.
- Systems: all.
- Phone/tablet: same.
- Anchor: `renderScenes` ~13856, `pickMapFile`, `encSceneList`

## Campaign

### Campaign title and picture
- What: a campaign name, tagline and cover picture shown at the top left and in backups. Title max 60, tagline max 90. Logo is shrunk to 640 px or less (webp or jpeg) inside two chunks. Save names are "Title (last 5 of id)".
- Where: tag `#campTag` (aria-label "Campaign"): logo button (title "Change the campaign title and picture"), title button (title "Change the campaign and session titles"); placeholder "Name your campaign" for hosts. Dialog "Your campaign": fields "Title" (placeholder "e.g. The Sunken Crown"), "Tagline (optional)" (placeholder "e.g. Session 12: Into the Mire"), section "Cover picture or logo" with "Add a cover picture or logo" / "Change the picture" / "Remove", "Cancel" / "Save". Text "The title and picture show at the top of everyone's screen, and go into table backups." While a session runs the dialog also has "This session": "Number", "Name (shown as the title while it runs)".
- Who: hosts edit; everyone else gets a read-only view (title, tagline, picture; Esc or click closes), only if there is something to show.
- Systems: all.
- Phone/tablet: same.
- Anchor: `openCampEdit` ~15000, `openCampView`, `campPicker`, `saveCamp`, `ensureCampId`

## Sessions

### Start a session / Stop session
- What: numbered play sessions with start and end autosaves, notes headings and an optional timer.
- Where: play button title "Start a session" (owner only) opens dialog "Start a session": "Session number" (0-9999, default highest+1), "Session name" (max 60, placeholder "e.g. Into the Mire (optional, add it later if you like)"), "Cancel" / "Start the session". Stop button title "Stop Session N: name"; needs a second click ("Stop?", disarms after 3.5 s). Label format "Session N: name". Timer `.sesstimer` (H:MM:SS, title "Started HH:MM"), shown if "Show how long the session has run" is on. Toasts "… has started." / "… has ended after X". Start and end make saves named "Start of …" / "End of …". Hosts can edit the running session in the campaign dialog (`editSession`).
- Who: owner starts and stops; hosts edit.
- Systems: all.
- Phone/tablet: same.
- Anchor: ~14009, `editSession`

## Saves

### Autosaves and manual saves
- What: "Latest" is rewritten a few seconds after changes; a dated save every 10 minutes; named saves by Save, Ctrl+S, session start/end.
- Where: constants `AS_EVERY` 10 min, `AS_KEEP` 12, `AS_NAMED` 20, `AS_DAYS` 7, `AS_IDLE` 3 s, `AS_MAXWAIT` 20 s, `AS_PIC` 4096. Prune: 12 newest dated, newest of each day for a week, 20 newest named. Storage: browser IndexedDB `critter-autosaves`, or a folder (desktop app, or File System Access in Chrome/Edge; not in frames). Folder layout `<folder>/<campaign or lobby>/index.json, latest.json, saves/<time>.json, pictures/<id>.txt`; pictures deduplicated by fingerprint. Save key: `CAMP.sk` / lobby code / "solo". Toasts "Saved to <place>. The Homebase keeps one too." / "Couldn't save the table." / "Only the lobby owner and co-owners keep saves of the table." Default folder suggestion "Documents › CritterVTT › Saves". Warning toast once: "Couldn't write to the saves folder X. Check that it's still there."
- Who: owner and co-owners (host).
- Systems: all.
- Phone/tablet: same (browser storage).
- Anchor: ~14098, `saveByHand`, `asLobby`

### Rewind the table
- What: go back to an earlier save. The current table is saved first as "Before rewinding" so it can be undone.
- Where: dialog "Rewind the table" (icon cycle). Menu: Critter VTT menu > "Rewind the table" (hint "Go back to an earlier save"); GM tools > Tools > Autosaves > "Rewind the table…". Source segments "In your saves folder" / "In this browser" and "On the Homebase" (lobby with a Homebase only). Rows: label ("Latest" / name / "Autosave"), date, size, "Rewind to this" (second click "Sure? Click again"). Buttons "Save now", "Folder: X" / "Save to a folder…".
- Who: host.
- Systems: all.
- Phone/tablet: same.
- Anchor: `openRewind` area ~14098-14433

### Carry on where you left off
- What: in solo mode, offers the newest save from another table 3.2 s after start.
- Where: dialog "Carry on where you left off?" with "Carry on" / "Not now".
- Who: solo user.
- Systems: all.
- Phone/tablet: same.
- Anchor: `offerContinue`

## Critter VTT menu and help

### Critter VTT menu
- What: main menu, opened by clicking the logo, or Esc ("Esc opens and closes this menu" in Help; the Esc handler order was not traced, so treat the exact behaviour as unverified).
- Where: aria-label "Critter VTT menu"; badge "Alpha"; subtitle "Open source Virtual Table Top System · Version X". Items (visibility): Camp (flame; host or at camp), Party (coins; in lobby), Save (hint "To <place> (Ctrl+S)"; host), Open the saves folder / Choose a saves folder (host, where folders work), Rewind the table (host), Export everything (hint "The whole table as one .zip"; host), Restore from a file (opens table rules > Backup; host), Lobby (hint "Code, players, settings"; shared), Leave lobby (shared), Walkthrough, Your name and token, Look, Accessibility, Help, Check for updates (desktop or Android app), Roll guide, GM tools (host), Full screen / Leave full screen, Homebase (desktop only, `changeHomebase`), Credits. Footer "Made with love by booskers / Polychrome.", Android app version, GitHub link, "Back to the table" / "Close". The splash screen shows the version.
- Who: all (items filtered by role).
- Systems: all.
- Phone/tablet: same.
- Anchor: `openCritterMenu` ~14433

### Look
- What: per-computer colours and fonts (`tt.look`).
- Where: Menu > Look. "Highlight colour" (10 swatches, "My colour", any colour), "Second colour" (8 swatches), "Light or dark" (Dark / Light), "Surface tint" (0-14, default 4), "Picture colour" (Off 0 / Soft 0.6 / Full 1), "Fonts" (sets from `LOOK_SETS`, including "Easy reading" and "Dyslexia-friendly"), "Back to Critter VTT's look", "Done". Fonts load from Google Fonts at runtime.
- Who: each person.
- Systems: all.
- Phone/tablet: same.
- Anchor: Look dialog ~14433+

### Accessibility
- What: motion, contrast and reading aids per person.
- Where: Menu > Accessibility. Motion (Like my computer / Less motion / Full motion); "Hide screen effects on my screen"; "Stronger contrast"; "A font for dyslexia" (restores the earlier font set via `tt.fontsBefore`); Chat pop-ups (Normal / Longer / Until clicked); "Read out new messages and rolls"; long guide text on keyboard, phone, screen reader (Tab, skip links, arrow keys move a token one square, Enter opens its sheet, Esc leaves the list); buttons "Keys and Help", "Close".
- Who: each person.
- Systems: all.
- Phone/tablet: same.
- Anchor: Accessibility dialog ~14433+

### Help (keys)
- What: key and gesture table.
- Where: Menu > Help. Lists Esc, Ctrl+S, Ctrl+Z, Space+drag or right-drag (pan), Ctrl+wheel (zoom), "Hold the mouse still" (ping; Shift: everyone looks there), drag a token (plans a path; Alt for a free drag), Shift+click (add to selection), Delete, double-click, Tab then arrows; plus a TOOLS key list. Buttons "Walkthrough for players", "Walkthrough for GMs", "Check for updates", GitHub, "Close".
- Who: all.
- Systems: all.
- Phone/tablet: same.
- Anchor: Help dialog ~14433+

### First start and walkthrough
- What: first-run welcome, then guided tours.
- Where: "Welcome to Critter VTT": "How will you mostly play?" with "I run games" / "I play" / "Skip for now". GM step "Where should your saves go?" ("Documents › CritterVTT › Saves" / "Choose a folder…" / "Keep them in this browser"). Then "A quick walkthrough?" ("Show me around" / "The GM tour instead" / "Not now"). Tours: player (about 3 min) and GM (about 6 min), hands-on "Try it" steps that auto-advance; sections Welcome / The table / Your character / Around the screen / Running the table (GM) / Done. Keys: Esc ends, arrows page. Buttons "Back" / "Next" / "Skip this one" / "Finish" / "End the tour". Phone and tablet variants (`TOUR_MOB`, `touchWords`). Old-address bar: "Critter VTT has moved to live.crittervtt.com." with "Move there" / "Later".
- Who: everyone; the GM tour is for hosts.
- Systems: all.
- Phone/tablet: tour wording changes (`TOUR_MOB`). The Android app is join-only (`PLAYER_APP`).
- Anchor: `firstRunSetup`, `startTour`, `TOUR` ~13865-14008

## Phone and tablet app feel

### Share invite, turn alerts, wake lock, haptics
- What: native features on phones and installed apps.
- Where: `shareInvite` (native share sheet or Android bridge); turn notification "Your turn" / "It's your turn at <campaign>." (Android `notify`, or browser Notification via the service worker); `askTurnAlerts` toasts when blocked; screen wake lock while in a lobby on coarse-pointer devices; haptic `buzz` on checkbox changes; service worker `/sw.js` registered on crittervtt.com, poly-chrome.cc, workers.dev, localhost.
- Who: everyone.
- Systems: all.
- Phone/tablet: this is the phone and tablet behaviour.
- Anchor: ~14757

## Fog, darkness and sight

### Fog of war
- What: per-scene fog. State per scene in `state/fog`: `on`, `ops` (revealed and hidden rectangles in order, last 300 kept), `dark`, `vis`, `range` (0-200), `mode` ("solid" or "gray"), `col` (default `#07080b`), `op` (0.2-1, default 1).
- Where: GM tools > Map > "Fog of war" (see Map tab); Builder bar button for dark/lit.
- Who: host controls; players see fog. The GM sees a 55 percent shade where players are covered. "Hidden" rectangles stay hidden whatever anyone sees.
- Systems: all.
- Phone/tablet: same.
- Anchor: `FOG`, `fogWrite`, `buildFog`, `paintFog`, `drawGmFog` ~15038

### Darkness (dark scene)
- What: an unlit scene: only lights, darkvision, or a square around each character show. GM view uses a lighter shade (0.5) than players (0.94) unless previewing.
- Where: "Scene is dark" / "Scene is lit" in the Map tab; builder bar button "Dark scene" / "Lit scene" (moon/sun icon). Titles: dark "Only lights (and darkvision, or a square around each character) show this scene. Click to light it up." / lit "Everything is lit. Click to make the scene dark, so only lights show it."
- Who: host sets.
- Systems: darkvision read from a token's `dv` or from the sheet text "darkvision N" (converted by the table's feet-per-square); effectively dnd5e and any sheet that contains the word.
- Phone/tablet: same.
- Anchor: `drawLighting`, `darkvisionOf` ~15144

### Sight (what my characters see)
- What: with "Each player sees what their characters see", players see only what their own tokens see (walls block it). Tokens are mine when `pu` is me or the sheet is my character. Other players' characters stay visible in the fog while nothing but open air lies between.
- Where: Map tab checkbox and "Sight range in squares".
- Who: players; the GM only via "See as players".
- Systems: all.
- Phone/tablet: same.
- Anchor: `myTokens`, `drawFriendsInFog`, `fogCovered`, `fogForMe`

### See as players
- What: GM preview of darkness and fog through their own tokens' eyes.
- Where: Map tab "See as players" / "Seeing as players"; builder bar "See as players" (eye-target icon).
- Who: GM.
- Systems: all.
- Phone/tablet: same.
- Anchor: `gmPreview` ~15157

## Walls, doors, windows, lights

### Scene builder
- What: toolbar for drawing walls and placing lights. Walls and lights show only while it is open; players never see them.
- Where: GM tools > Map > "Open the scene builder" / "Leave the scene builder". Toolbar (aria-label "Scene builder", label "Scene builder"): "Select" (title "Select and move walls and lights; drag a wall's end to bend it"); "Wall" (title "Stops movement, sight and light"), "Window" ("Stops movement; sight and light go through"), "Door" ("A wall until opened: anyone can double-click it"), each "drag to draw. ... Ends snap to the grid and to other walls."; "Light" (title "Click to place a light with the settings beside it"); light settings: Radius (0.5-60 squares, default 6), Colour (default `#ffb45c`), Intensity (10-100, default 85), effect select "Flickering flame" / "Slow pulse" / "Steady"; "Drawings → walls" (trowel, title "Turns the drawings you have selected into walls of the kind picked here"); "Dark scene" / "Lit scene"; "See as players"; "Done". Opening toast: "Scene builder: walls and lights show. Players don't see them." Choices remembered in `tt.bwk` and `tt.blight`.
- Who: host.
- Systems: all.
- Phone/tablet: same.
- Anchor: `toggleBuilder`, `renderBuildBar` ~17439, `WALL_KINDS` ~15069

### Walls, windows and doors (behaviour)
- What: wall: blocks movement, sight and light. Window (glass): blocks movement only. Door: a wall until opened. Doors toggle by double-click anywhere; right-click menu entry "Open the door" / "Close the door" (wooden-door icon), not for spectators. Walls can run on as polylines; ends can be dragged.
- Where: board, builder, door right-click menu.
- Who: anyone except spectators opens or closes doors; only hosts build walls.
- Systems: all.
- Phone/tablet: touch hold opens the menu on a door.
- Anchor: `sceneWalls`, `blocksSight`, `blocksMove`, `toggleDoor` ~17220, `doorAt`, `wallEndAt` ~15288

### Lights
- What: light sources (builder), tokens with a light aura, and equipped light items in a sheet's inventory. Each is clipped by walls (shadows). Effects: flame flicker, pulse, steady. Lights tint the scene gently; in dark scenes they punch holes in the darkness.
- Where: builder "Light"; token aura of kind light (default `#ffd27a`); equipped items matched by name: sunrod 60 ft, lantern 60 ft, lamp 45 ft, torch 40 ft, candle 10 ft, everburning/light stone/glowstone/luminous 40 ft (converted to squares by the table's feet per square, min 1).
- Who: host places lights; players' items light automatically when equipped.
- Systems: item lights read the inventory (`inv` with `eq`) so only systems with an inventory list; feet-based radius uses table movement units.
- Phone/tablet: same.
- Anchor: `lightsHere`, `LIGHT_ITEMS`, `itemLight` ~15121-15141

## Universal VTT map import

### Import map
- What: imports a .dd2vtt / .uvtt / .df2vtt file as a new scene with the picture, walls, doors, windows and lights, fully fogged (fog on), visible only to the GM until revealed.
- Where: Scenes dock footer "Import map" (treasure-map icon); picker accepts `.dd2vtt,.uvtt,.df2vtt`. Dialog "Import map": "Scene name" (max 30, default the file name), facts line "From <file>: W × H squares, N walls, N doors, N windows, N lights.", tick rows "Walls, doors and windows" (hint "Doors come in closed; windows let sight and light through") and "Lights" (hint "With their radius and colour"), hint "It becomes a new scene only you see until you reveal it, fully fogged.", buttons "Cancel" / "Import as a new scene" ("Importing…" while busy). Limits: file up to 60 MB, 24 scenes, 400 rows written (warning "This map is very detailed: only part of its walls and lights come in (400 of N pieces, doors first)."). Messages: "Only the GM can import maps.", "<file> is N MB. Map files up to 60 MB can be imported; export it at a lower resolution.", "<file> isn't a map file Critter can read (Universal VTT: .dd2vtt, .uvtt, .df2vtt).", "The picture in <file> can't be read." / "...is too large to read on this device.", "This map's squares are very large or small; the picture may not line up with the grid." (when scale falls outside 10-400), "Importing <name>…" (over 40 rows), "Imported <name> with N walls and N lights. Only you see it until you reveal it.", failure "Couldn't import <name>: the picture didn't upload. Check the connection and try again."
- Who: GM only.
- Systems: all. Walls, lights flame/steady chosen by colour (warm = flame).
- Phone/tablet: same.
- Anchor: `uvttParse`, `readMapFile`, `mapImportDialog`, `importMap`, `pickMapFile` ~17249

### Undo map import
- What: Ctrl+Z removes the imported scene, its picture, fog and anything added to it. If the imported scene is already live: "Reveal another scene first, then undo the import."
- Anchor: `undoMapImport` ~17410

## Moving tokens

### Moving a token: planned path
- What: dragging a token plans a path (A* on half-square cells, round walls, windows, closed doors and other tokens), shows it dotted with the distance and a ghost token, then walks it on release. Alt gives a free drag. Narrow gaps (under 0.8 of a token) are closed; a blocked drop moves to the nearest open spot, or shows "No way through".
- Where: label pill shows distance by the table's unit; with a speed known: "... of N <unit>", plus " · over speed" in red, or " · can't move (<why>)". Distance rule per table (diagonal rule, unit).
- Who: whoever may touch the token.
- Systems: speed and units come from each system's movement rules (`moveRules`, `speedOf`); conditions can set speed (grappled, restrained, paralyzed etc. set speed 0; exhaustion halves or zeroes it).
- Phone/tablet: same.
- Anchor: `planPath`, `drawMovePath`, `tokPos` ~17472-17577

### Follow the leader (marching order)
- What: a token follows another; the followers replay the leader's path and string out behind it, staggered 320 ms by marching order. No chains (picking a follower as a leader joins the root leader). Moving a follower by hand ends its following. Following holds still while a turn order runs and catches up when it stops. A chain-mark badge (manacles icon) shows on followers.
- Where: token right-click menu: "Party follows …" (GM) or "Follow…" (players), subtitle "Walk behind another token; the party follows in marching order" (or "Walks behind X — pick another or stop"); sub-menu "Walk behind…" with "Stop following" (unlink icon), one button per candidate token, "No other token here to follow.", and the hint "Followers walk the path the leader walked, in marching order. Moving a follower by hand ends its following." Leader menu: "Party follows" (GM) / "Followed by" with draggable rows (grip title "Drag to change the marching order, or use the arrow keys"; per-row unlink title "Stop <name> following"), hint "Drag to change the marching order; the first follower sets off first." Toasts "Following X." / "The party follows X." / "A token can't walk behind its own follower."
- Who: GM for any token and several at once; players for their own tokens; not spectators. The page of whoever plays the follower writes the replay; the GM writes for unowned tokens.
- Systems: all.
- Phone/tablet: reached by touch hold on the token (opens the menu).
- Anchor: `followSet`, `folDrive`, `folReplay`, `folTrail`, `FOLLOW_GAP` ~17579; menu ~9990

## GM layer

### GM layer (hidden things)
- What: things only the GM sees. New drawings and tokens can be made hidden by default, and any single token can be hidden or shown.
- Where: GM tools > Map > GM layer: checkbox "What I draw or place is hidden from players" (`tt.gmLayer`; toasts "New drawings and tokens are only for you." / "New drawings and tokens are for everyone."). Hint "Right-click a token to hide or show it. Hidden things look faded to you." Token menu: "Hide from players" / "Show to players" (subtitle "Put it on the GM layer" / "Move it off the GM layer").
- Who: GM only.
- Systems: all.
- Phone/tablet: touch hold opens the token menu.
- Anchor: `gmLayer`, `seesShape` ~17716; menu ~10121

## Conditions, health bars, auras

### Conditions
- What: each system has its own condition list; a condition on a sheet changes that sheet's rolls (advantage, disadvantage, auto-fail, modifiers, dice) and sometimes movement speed. Sheets with no automatic effect say "(no automatic effect on rolls)" in the tooltip.
- Where: sheet box "Conditions" (summary "Add or remove conditions"; empty text "None. Conditions you switch on here, or on the token, change this sheet's rolls by the rules of <system>."), and the token menu. Chips toggle on/off; conditions with a value count up on each click (max shown per condition), then switch off. Badges drawn round the token (up to 7, then "+N"). Roll cards get tags like "Poisoned" and "fails automatically (...)"; advantage and disadvantage cancel with "advantage and disadvantage cancel".
- Lists by system:
  - dnd5e: Blinded, Charmed, Deafened, Exhaustion (max 6), Frightened, Grappled, Incapacitated, Invisible, Paralyzed, Petrified, Poisoned, Prone, Restrained, Stunned, Unconscious, Concentrating.
  - pf2e: Blinded, Clumsy, Concealed, Confused, Dazzled, Deafened, Doomed, Drained, Dying, Enfeebled, Fascinated, Fatigued, Fleeing, Frightened, Grabbed, Hidden, Immobilized, Invisible, Off-guard, Paralyzed, Persistent damage, Petrified, Prone, Quickened, Restrained, Sickened, Slowed, Stunned, Stupefied, Unconscious, Wounded (valued ones max 3 or 4; status penalties take the worst, circumstance penalties separate).
  - daggerheart: Hidden, Restrained, Vulnerable.
  - coc: Major wound, Prone, Unconscious, Dying, Temporary insanity, Indefinite insanity.
  - savage: Shaken, Distracted (-2 Trait/attack), Vulnerable, Entangled, Bound, Stunned, Prone, Incapacitated.
  - v5: Impaired (physical) (-2 dice physical pools and attacks), Impaired (mental) (-2 dice social and mental pools), Frenzy, Torpor, Blush of life. The two impaired conditions switch on by themselves when the sheet's Health or Willpower is full ("from the sheet").
  - generic: the dnd5e list without Exhaustion, Charmed, Deafened, Concentrating, plus Bleeding, Hidden, Blessed, Concentrating.
  - pbta, blades, shadowrun, fate: a light list (generic conditions with no roll effects).
  - Sheet-derived (shown "from the sheet"): blades Level 1/2/3 harm (level 2: -1d to action rolls), shadowrun Wound modifier (-1 die per three boxes, already in the sheet's skill tests).
- Who: host, or whoever plays the sheet ("Only the lobby owner or whoever plays this can change that."); tokens without a sheet: "That token is not yours to change."
- Systems: see lists.
- Phone/tablet: same.
- Anchor: `CONDS`, `condPicker`, `conditionsBox`, `condAdjust`, `setCond` ~17720-18190

### Condition duration and repeats
- What: each active condition has a duration row ("<name>: how long does it last?"): tiles "Until removed" (perm), "Rounds" (with "Rounds left" input 1-99, default 3), "Next turn" (until the end of its next turn), "Save ends" (only dnd5e, pf2e, generic; "Save" modifier, "against DC" 1-40, default DC 15, `1d20`). Repeat select: "no repeat" / "start of its turn" / "end of its turn" / "start and end of its turn", then a dice field (default `2d6`; field label "Dice to roll each time") and "as damage" / "as healing" / "just a roll in chat", and button "Roll it now" (title "Roll the repeating effect once"). Hourglass button on each active chip: title "How long <name> lasts", aria-label "Duration of <name>".
- Where: sheet Conditions box; token condition picker.
- Who: same as conditions.
- Systems: "Next turn" and "Save ends" need a sheet and turn order mode (hidden in "spot" turn mode or for tokens without a sheet); bare tokens only count rounds, and repeats are disabled for them. "Save ends" only for dnd5e, pf2e, generic.
- Phone/tablet: same.
- Anchor: `condPicker`, `tickConds`, `tickTokenConds`, `repeatCond` ~17906-17960, `durText`

### Health bars on tokens
- What: a bar above the token: green above 50 percent, amber above 25, red below. Characters' bars are public; an NPC's bar shows only to the lobby owner and whoever plays it.
- Systems: dnd5e, pf2e, generic, pbta, etc.: `hp` / `hpmax`; daggerheart: `hpmax` (default 6, NPC 5) minus `hp_marked`; shadowrun: 8 + half Body minus `phys`; v5: Stamina+3 (max 15) minus `health` (NPC `healthmax`, default 6); coc: (CON+SIZ)/10 for characters, `hpmax` for NPCs.
- Anchor: `hpOf`, `hpVisible`, `drawTokenExtras` ~18010-18030

### Elevation badge
- What: badge on the token's edge: "↑ N" above ground, "↓ N" below, in the table's unit.
- Anchor: `drawTokenExtras` (uses `elevFx`)

### Auras
- What: a ring or glow around a token: light aura (soft glow) or other aura (dashed ring with a fill). Tokens standing inside someone's aura glow in that aura's colour. A light aura on a non-GM token also lights the scene.
- Where: token aura settings (elsewhere); drawn by `drawAura`.
- Who: set by whoever edits the token.
- Systems: all.
- Anchor: `drawAura`, `auraLit` ~18198

## Targets and applying damage

### Targeting
- What: choose which tokens your next roll aims at; everyone sees coloured rings (merged per seat colour). Up to 24 targets (toast "That is a lot of targets."). Per-seat lobby doc `lobbies/<code>/targets/<seat>`, removed when the seat leaves or the page closes. Solo: `tt.targets.<lobby or solo>`.
- Where: token right-click menu "Target" / "Stop targeting" (subtitle "Your next roll can be applied to this token"); keyboard T (token under the pointer, or the selected one; not with Ctrl/Meta/Alt/Shift, not in text fields, not on phone layout). Toasts "Targeting X. Your next roll can be applied to it." / "Stopped targeting X."
- Who: everyone (including players on their own seat).
- Systems: all.
- Phone/tablet: T key does not run in the phone layout (`MOB.on`); use the token menu.
- Anchor: `toggleTarget`, `targetsWrite` ~18246; key handler ~10133

### Apply to your targets (roll card strip)
- What: buttons on a roll card put its total on the targeted tokens. Heading "Apply to your targets" on your own cards, "Targets" on others'. Damage type select (aria-label "Damage type", "no damage type" then bludgeoning, piercing, slashing, fire, cold, lightning, poison, necrotic, radiant, force, psychic, physical, stun) only appears when a target's sheet has resistance text. Resistance text is read from `resist`, `traits`, `notes`, `features`, `abilities`, `desc`, `motives`: "immun..." gives 0, "vulnerab..." gives 2, "resist..." gives 0.5; per-clause matching. Badges "immune" / "vulnerable" / "resistant". Row also shows `cur/max` where visible. "nothing to apply" when the total is 0.
- Buttons by system:
  - Default (dnd5e, pf2e, daggerheart, coc, pbta, blades, fate, generic): "−N", "½" (half, min 1), "×2".
  - v5: "superficial −ceil(N/2)", "aggravated −N".
  - shadowrun: "physical −N", "stun −N", "soak first" (rolls Body + armour dice `srN`, hits on 5 and 6 each take 1 off).
  - savage: "wounds −N", "then soak (Vigor)" (rolls the Vigor die; 4 is a success, each 4 more a raise; each removes a wound).
  - All: "Heal instead" (heart-plus), "Undo" (title "Put that back (within 10 seconds)", hides itself after 10 s), "Concentration save" (after damage to a concentrating target), "Apply to all" (when more than one target, always as damage).
- Badges "waiting for the GM" (a monster sheet and the player is not allowed) / "not yours to change"; the GM sees "waiting for you" on a player's card.
- Who: GM applies to anything; a player applies to their own character; monsters only by the GM unless "Players apply their own damage to monsters" is on. Toasts: "That token has no sheet, so there is nothing to write the damage on.", "That sheet belongs to someone else.", "The GM applies damage to monsters here. Turn it on in the DM tools if players should do it themselves."
- Systems: see below.
- Phone/tablet: same.
- Anchor: `targetStrip`, `applyTarget`, `sysApply`, `resistOf`, `mayApply` ~18272-18545

### What a roll does to a target (per-system damage rules)
- What: written onto the sheet in each system's terms and posted to chat ("<name> applies <note> (<target>)"; "heals" for healing). Undo covers only the fields touched, 10 s ("Too late to undo that." afterwards; "Undone."). Also joins the Ctrl+Z history ("the damage on <sheet>").
- dnd5e/generic/pf2e: temp HP absorbs first; at 0: dnd5e makes a death save failure (dead outright if the hit is at least the maximum), pf2e raises Dying (limit 4 minus Doomed, max 3; sets Unconscious, uses Wounded); generic marks Unconscious. Healing from 0 clears Unconscious; pf2e then adds Wounded if dying; dnd5e clears death saves.
- coc: major wound at half the maximum or more in one blow (noted on the card, Keeper adds the condition); at 0 with a major wound sets Dying, else Unconscious; at least the maximum is "dead outright".
- daggerheart: thresholds `t_minor` (default 1), `t_major` (7), `t_severe` (13): marks 0 / 1 / 2 / 3 slots; at all slots "down: a death move".
- v5: superficial halves (rounded up), aggravated full; past health means "incapacitated at least".
- shadowrun: physical / stun tracks with maximum 8 + half Body (or Willpower for stun); stun full means Unconscious; physical full and over by more than Body means dead.
- savage: Toughness (sheet value, else 2 + Vigor/2 + armour); below it nothing, at it Shaken, each 4 over adds a wound, already Shaken and any hit adds a wound; wounds capped at 3 ("Incapacitated at the next").
- blades: damage 1 marks harm 1, 2 marks harm 2, 3+ marks harm 3 on the sheet; heal clears one level.
- pbta, fate: no health on the sheet, so a line "−N noted on <sheet>" is the record.
- Where: roll card target strip.
- Who: see permissions above.
- Anchor: `sysApply` ~18298

### Concentration save
- What: button "Concentration save" after damage to a target with the Concentrating condition: rolls `1d20` plus CON modifier vs DC max(10, half the damage), labelled "<name>: concentration vs <DC>".
- Systems: only systems with a Concentrating condition (dnd5e, generic).
- Anchor: `concentrationSave` ~18444

## Turn glow and following the turn

### Whose turn it is (token glow and follow)
- What: the active combatant's token glows, and the view can follow it. Group entries (`grp_`) match all tokens of the group; library entries match tokens of their sheet; player entries match that player's character sheet (current system, linked).
- Where: toggle checkbox "Follow whoever has the turn" (turn order panel; remembered as `tt.follow`); on turn change the view centres on the active token (toast "Following <name>").
- Who: each person for their own view.
- Systems: all.
- Phone/tablet: same.
- Anchor: `activeTurnTokens`, `followTurn` ~18548; checkbox ~6312

## Keyboard board control

### The board without a mouse (token list)
- What: after the board, Tab reaches a list of the board's tokens, one button each, read out like "<name>, column C, row R" plus ", hidden from players", elevation ("N feet up/down", or a range band in Daggerheart: melee, very close, close, far, very far) and ", not yours to move". Arrow keys move the token one square (walls and tokens stop it, as when dragging), Enter or Space opens its sheet (or "This token has no sheet."), Esc leaves the list. Focusing a token selects it (if yours) and scrolls it into view. Skip links jump to the dice or the first token ("No tokens on the board yet." / "The dice aren't there right now."). Moving by keyboard ends following for that token. Messages: "<name> isn't yours to move." / "<name> can't go there: something is in the way." / "<name>: column C, row R."
- Where: `#tokList`, `#srLive` live region; icon-only buttons take their title as accessible name.
- Who: players see tokens they can touch or that are not under fog; hosts see all.
- Systems: all (elevation phrasing per unit).
- Phone/tablet: same.
- Anchor: `tokLabel`, `kbMove`, `renderTokList` ~18565-18653

## Pings

### Ping
- What: press and hold the board for 0.6 s to ping a spot. With Shift the lobby owner also pulls everyone's view there (toast "Everyone is looking here now."). Pulses last 1.8 s in your colour. Old pings from before you joined are ignored.
- Where: board (select or hand tool, not while Space is held). On touch, holding a token, note, door or drawing opens its menu instead (with a buzz); holding empty board pings.
- Who: everyone; only the owner's Shift-ping moves other views (checked by `p.by === S.owner`).
- Systems: all.
- Phone/tablet: as described; touch hold on empty board pings.
- Anchor: `doPing`, `readPeerPings`, `drawPulses` ~18655; hold timer ~5931

## Grid alignment

### Align the grid to the map
- What: drag over exactly one square of the map background to scale and shift the picture so the grid fits it. Scale clamps to 10-400 percent (toast "The map needed more scaling than allowed; it is as close as it can get."). Sets the scene's cloth grid on and remembers the previous placement.
- Where: GM tools > Map > Map grid > "Align the grid to the map" (toast "Drag over one square of the map."); then drag. Messages: "Set a background map first, in the scene settings (GM tools › Map)." / "Drag over one whole square of the map." Finish toast: "The grid now matches the map. Undo, or GM tools › Map › Reset the grid alignment, puts it back."
- Who: GM.
- Systems: all.
- Phone/tablet: same.
- Anchor: `alignGridTo` ~18686; tool hook ~6050

### Reset the grid alignment
- What: puts the map back to how it was before alignment (or to the standard placement).
- Where: Map tab "Reset the grid alignment". Messages: "This scene has no background map." / "The map is back the way it was before you aligned it." / "The map is back to its standard placement."
- Who: GM.
- Systems: all.
- Phone/tablet: same.
- Anchor: `resetGridAlign` ~18710

## Ambience

### Ambience (sound beds)
- What: looping sound beds made in the browser, set by the owner and heard by everyone: Rain, Wind, Campfire, Tavern, Battle, Cave, Forest. Levels via the effects state (0 off, 1 half volume 0.5, 2 full). Volume follows the dice volume. Sound starts after the first tap or click on the page (browser rule).
- Where: GM tools > Effects tab (ambience sits beside the screen effects, keys `amb_rain`, `amb_wind`, `amb_fire`, `amb_tavern`, `amb_battle`, `amb_cave`, `amb_forest`).
- Who: owner sets; everyone hears.
- Systems: all.
- Phone/tablet: same (needs a tap first).
- Anchor: `AMB_LIST`, `ambStart`, `applyAmbience` ~18721

## Found while auditing

- `#saveBtn` is permanently hidden (`paintSaveBtn` sets `hidden = true`), yet it still carries a title, a "warn" state and serves as the icon source for the menu's Save item; leftover dead UI. ~14098.
- Orphan comment "Critter VTT for Android checks GitHub for a newer app…" sits in the saves-folder code and describes nothing nearby. ~14098.
- `turnAlert` reads `S.campaign && S.campaign.title`, but the campaign title lives in `CAMP.title`; the Android/browser notification likely always says "the table". ~14757.
- "Table rules" button in GM tools is shown to anyone who can open the window, not only owner (rules dialog may allow more than intended). ~12974.
- In `renderDmPop`, `tn`/`tl` are used in callbacks before their `const`/`let` declarations; works only because the callbacks run later; fragile. ~12974.
- Look dialog loads fonts from `fonts.googleapis.com` at runtime: external network dependency (offline, privacy, strict CSP). ~14433.
- Help text says "Hold the mouse still" for pings; the actual rule is press and hold the left button 0.6 s on the board with the select or hand tool (moving cancels). ~5931 vs Help.
- Cards button in GM tools > Tools > More (`cardNewDlg`, `renderCardTray`) is not in the brief's feature lists; make sure the guide covers it.
- Fog, walls and scene-builder code lives at ~15038-15292 and the builder bar at ~17439, so the lines are not in the ranges the brief expected (13442-15294 for fog; the builder UI is in the later range).
- `condPicker`: the "Save ends" tile uses `D20_SAVE = [dnd5e, pf2e, generic]`; other d20-like systems (daggerheart, coc) do not get it, and "Next turn" / "Save ends" disappear in "spot" turn mode; no on-screen explanation.
- `condPicker` repeat selector is disabled for tokens without a sheet (`if (!ent) rep.disabled = true`) with no tooltip explaining why.
- Condition effects are listed per system, but `COND_LIGHT` (pbta, blades, shadowrun, fate) has no roll effects at all (all `fx: null`); the tooltip says "(no automatic effect on rolls)", but the chip list is the dnd-style generic set (Blinded, Poisoned, etc.), which is odd for Blades, Fate and Shadowrun.
- `sysApply` for dnd5e/pf2e/generic: "Hit at 0 hit points" always counts one failure; the note says a critical hit counts as two, but the code never applies two (manual).
- `sysApply` for coc: "major wound" is only noted on the card; the Keeper must add the condition by hand; "Major wound" is not set automatically even when the damage is major, except through the dying branch.
- "Apply to all" always applies as damage (no heal, no type-specific buttons per system such as v5 aggravated or shadowrun stun), regardless of the system buttons shown per row.
- `resistOf` matches text anywhere in notes, traits, features, abilities, desc, motives, so "no resistance to fire" would count as resistant; clause-split is by period, semicolon, comma or newline only.
- Targeting key `T` does nothing on the phone layout (`MOB.on`) and is not listed in the toast or Help for phones (token menu is the only way).
- `kbMove` limits a move to 1.6 squares of path length, so diagonal moves round a corner or a wall can fail with the "something is in the way" message.
- `readMapFile` rejects import for non-GM with a toast, but the "Import map" button is only shown in the host's Scenes dock; co-owner status is covered by `amGM()` (consistent) but the toast says only "the GM".
- Map import writes at most 400 rows; the rest are dropped, and the dialog warns when rows exceed the cap; no way to import in parts.
- `uvttParse` handles windows from a `windows` list or portals marked as window, and merges `objects_line_of_sight` into plain walls (no distinction) and ignores `environment` (ambient light, darkness) from the file; the scene is not set dark even when the file says so.
- Ping docs: `pg.c` pulls others' view only when `p.by === S.owner`, so a co-owner's Shift-ping shows the toast "Everyone is looking here now." locally but does not move anyone's view.
- `folDiff` clears following when a leader is gone only from the owner (or a co-owner when the owner is away); players who lose their leader keep a dead follow mark until then.
- Ambience levels in `ambStart`: level 1 gives gain 0.5, level 2 gives 1, so "Light" and "Strong" labels (if used in the UI) match the screen effects; but the ambience entries share `FX` with screen effects so "Turn all effects off" probably also stops ambience (not verified in the UI text).

---

# Part: Audit part 4: Camp, music, tables, encounters, notes, shops, cards, desktop, Android, Homebase

Source: `crittervtt/crittervtt.html` (23,993 lines). Camp ~15294-17249, rest ~18786-23993. Anchors are symbols; line numbers drift.
Coverage note: Camp, Music, Random tables, Encounter builder, Party/Shop/Loot, Notes window, Cards tray and menus were read closely. Deck designer, Word import/export, handouts UI, trackers, turn order, bookkeeping and phone panel were read by signal only (labels and structure); their detail is thinner.

## Camp (the stage)

### Camp
- What: A side-on paper-stage scene (three.js, needs WebGL) where the GM sends the party to rest; characters stand, sit, sleep, cheer and wave on it.
- Where: main bar button `Camp` (flame icon, class `campbtn`). Critter menu item `Camp` (subtitle "Your camps, and sending the party", or "The party is at X"). DM popover tab `Camp` (shortcuts: `Camps`, `Back to the map`, rest buttons; hint "Camps live in the Camp button on the main bar. These are shortcuts.").
- Who: GM sees the button always. Players see it only while the party is at a camp; a pip shows and it pings for 6 s when the GM sends the party. Tooltips: GM "Your camps: build them, preview them and send the party" or "The party is at X. Open your camps"; player "The party is at X: go there or back to the map". GM click opens the Camps window; a player click toggles camp and map. Needs a lobby (not solo-only for sending).
- Systems: all (rest kinds differ, see Rest).
- Phone/tablet: bar has a `More` button (aria-label "More camp actions") holding Edit / Send the party here / Back to the map or Close the preview.
- Anchor: `renderChatBar` `.campbtn`, `campButton`, `openCamps` ~15294-17249.
- Camp view: full-screen `#campView` (aria-label "Camp"). Bar: `Quality` select (aria-label "Camp quality", Auto / Full / Light, stored `tt.campQ`), `Map` (players), `Actions` (players), `Rest` (GM), `People` (GM), `Edit` (GM), `Send the party here` (GM previewing), `Back to the map` (GM live) or `Close the preview`, `Done` (edit mode). Fade about 1 s (200 ms with reduced motion). Players cannot leave the party's camp. Desktop hover leans the camera.
- Limits: 24 camps, 80 pieces per set, 16 free lights, camp name 40 chars, 10 characters on stage, picture 1.5 MB each, 12 MB of pictures per table (200 KB packs), uploaded file 25 MB, pictures jpeg/png/webp.
- Toasts: "The camp needs three.js, which hasn't loaded. Check your connection."; "This device can't draw the camp (no WebGL)."; "A table keeps up to 24 camps."; "A set holds up to 80 pieces."; "A set holds up to 16 free lights."; "That picture is too large, even after shrinking it."; "Camps may hold 12 MB of pictures on this table and X MB are in use. Remove a set piece or a camp picture first."; "This browser has no room left for that picture."; "That file isn't a picture this browser can read."; "Backdrop set."; "Picture added to the stage."; "Draw something first.".

### Camps (window)
- What: List of the table's camps; send the party, edit, delete, create.
- Where: GM click on `Camp`; window title `Camps` (flame icon). Banner "The party is at <name>" with `Back to the map`. Per row: "Last used", `Send the party here` (flame) or "The party is here", `Edit` (paint-brush), delete icon (title `Delete <name>`, aria-label `Delete the camp <name>`, confirm `Delete the camp "<name>" and its own pictures?`). Footer: select "Start the new camp from" (Forest camp, Tavern, Road, Dungeon, An empty stage) and `Create` (sparkles).
- Who: GM only. Solo: camps kept in `tt.campsites`; lobby: docs `campsites/<id>`, `campsitepic/<key>`, `state/campsite {id, at, last}`. Included in backups/imports.
- Systems: all. Phone/tablet: same.
- Anchor: `openCamps`, `renderCamps`, `campDefault` (a camp can link a map scene; default = camp linked to live scene, else last used, else newest).

### Edit camp (set drawer)
- What: Drawer (aria-label "Edit camp", header "Edit camp", X "Done editing the camp") to build the set. Info text "Editing: the party sees every change" or "Editing: the party is not here, so this is a preview". Writes ~1 s after a change.
- Where: `Edit` in camp bar / Camps list. Tab group aria-label "Edit camp sections": `Pieces`, `Selected`, `Lights`, `Look`.
- Pieces: hint "Click a piece to add it. Drag…" (touch: "Tap a piece to add it, then drag it on the stage. Size and depth are under Selected."). Built-in pieces: backdrops Night sky, Dusk sky, Day sky, Tavern wall, Dungeon wall; Hills, Tree line, Pine, Oak, Bush, Rock, Boulder, Stump, Grass, Tent, Log seat, Campfire, Torch, Lantern, Candle, Window, Table, Barrel, Stool, Shelf, Pillar, Arch, Chains, Signpost, Fence, Cart, Crate (lit: campfire, torch, lantern, candle, window). "Your own pictures": `Upload a picture…`, `Draw a piece…`, checkbox "Use the upload as the backdrop", hint "Pictures with a transparent background look best. Everyone at the table sees what you add."
- Selected: Size (log slider), Layer (Far / Middle / Stage (where characters stand) / Front), Depth, Lift, Mirror, focus checkbox, "Its light" Colour / Brightness / Reach; `Duplicate`, `Remove` (danger), `Done`. Hints "Arrow keys move the picked piece; Delete removes it.", "Pick a piece on the stage, or from this list.", "The set is empty. Add pieces from Pieces."
- Lights: `Point light`, `Spotlight`, `Window light`; per light Colour, Brightness 0-8, Reach 1-30, Flicker 0-1, Depth, Cone 5-80 (spot), Width/Height 0.2-12 (window), `Remove the light`. Stage handles aria-labelled "Spotlight: select or drag", "Where the spotlight points". Hint "Lit pieces (campfire, torch, lantern, candle, window) bring their own light. Add free lights here and drag their handles on the stage."
- Look: Name (max 40), Mood (Night, Dusk, Day, Indoors, Storm), Backdrop (None, built-ins, own), Floor colour, Tint (Mood default, Sepia, Blood moon, Dream, Faded, Own colour, with "Tint colour" and "Tint strength"), Focus (layer), Blur 0-1. Hints "Light quality: fewer blur steps and no shadows on this device." / "Full quality: soft shadows and depth blur."
- Stage keys: wheel sizes picked piece (x1.08 per step); Shift+wheel moves nearer/further (snaps to depth bands); arrow keys move; Delete/Backspace removes; pieces snap to floor when y < 0.15.
- Draw a piece dialog: 512x512 canvas (aria-label "Drawing area"), brush colour, "Brush size" 2-80, Eraser toggle, Clear, Cancel, `Add to the set` (or `Use it`), Esc closes.
- Who: GM only. Systems: all. Phone/tablet: touch hint text differs. Anchor: `renderEditDrawer`, `campPieces`, `campDraw`.

### Camp picture (character in camp)
- What: Full-art standing picture of a character used in camp.
- Where: character sheet button `Camp picture` or `Add a camp picture` (flame). Hint "Stands X tall in camp." / "In camp it stands as its round token until it has one." Dialog `Camp picture`: hint "Full art of the character, standing. In camp it stands on a little base; a picture with a transparent background is used as it is, anything else you cut out next." Buttons `Upload`, `Draw` (opens "Draw the character"), `Use the portrait`, `Remove the camp picture`, `Close`. Prompt box "Give <name> a camp picture" with `Make a camp picture` and `Not now`.
- Cut-out editor "Cut it out": tools `Magic wand`, `Eraser`, `Restore`; `Undo`; Tolerance 4-80; Brush; `Back`/`Next`. Toast "Nothing is left of the picture: undo a step or restore some of it." Step 2 "How tall is it?": height 40-400 cm, hint "The grey figure is 1.75 m. The bottom of the picture is where the feet stand."; `Back`, `Save`.
- Who: whoever can edit the sheet. Systems: all. Phone: same. Anchor: `campPicDlg`, `campCutout`.

### Camp actions (poses, visitors, speech)
- What: Poses and movement in camp. Menu aria-label "Camp actions" (tap a character, or `Actions` on the bar): pose buttons (aria-label `<name>: <pose>`, aria-pressed) Stand, Sit, Sleep, Cheer, Wave; `Send away` for visitors (GM). Empty: "Your characters stand here once they have a sheet in this game."
- Drag a character to move it (x range +-12, depth -3..3, synced per person). Players act for their own characters (`canEdit`); GM for anyone and for visitors. With reduced motion a pose icon floats over the character. Characters walk on in sequence (260 ms stagger).
- Speech bubbles: chat lines rise over the speaker for 4 s + 45 ms per char (max 10 s), markdown stripped, clamped to 140 chars, only lines younger than 15 s; whispers quieter. Players speak through own character, GM through the newest visitor.
- Visitors: GM adds a sheet via People, by dragging a Library NPC onto the camp, or the Actions menu; toast "<name> comes into camp." Removed party members are marked `gone` until re-added.
- Anchor: `campActMenu`, `campSpeech`.

### People (camp panel)
- What: Who is on stage. Window title `People` (meeple-group icon), GM only, from camp bar `People`.
- Lists: "On stage" (exit button title `Take <name> out of the camp`); "Add a character or NPC" with search (placeholder "Search by name", aria-label "Search characters and NPCs"). Empty: "Nobody is on the stage.", "Nobody by that name.", "Everyone is already here. Make a sheet in the Library to bring in someone new." Hint "You can also drag a sheet from the Library onto the camp." Party sheets = same system, linked, owned by players present.
- Anchor: `campPeopleWin`.

### Rest
- What: GM calls a rest; each player confirms recovery for their characters.
- Where: `Rest` (camp bar, GM; popover aria-label "Rest") and DM popover Camp tab (hint "A rest works anywhere; it does not need a camp."). Short rest hourglass icon, long rest moon.
- Flow: GM call writes `state/camprest {id, kind, ts}` and logs chat "**<Rest>.** <desc>" from "Camp". Each player gets a dialog titled with the rest name, text "The GM calls a rest. <desc>", per-character checkboxes (default checked) with a preview or "Nothing to change on the sheet.", buttons `Recover` (heart-plus) and `Not now`; Esc closes. Requests older than 5 minutes are ignored. Only changed fields applied; logs "**<Rest>** - name: change; ..." from "Camp".
- Systems: dnd5e Short rest (An hour. Spend Hit Dice from the sheet to heal.) / Long rest (Eight hours. Hit points back to full; temporary hit points and death saves cleared.). pf2e 10-minute rest (Refocus and Treat Wounds, rolled from the sheet.) / Rest for the night (Eight hours. Regain Constitution modifier x level hit points (at least the level).). daggerheart Short rest (Clear 1d4 + tier Hit Points and 1d4 + tier Stress, the table's shortcut) / Long rest (Clear all Hit Points and all Stress.). coc A day of rest (Regain 1 hit point.). shadowrun A night's sleep (The Stun track clears.). generic and pbta A full rest (Hit points back to full.). blades, v5, savage, fate: Rest (The sheet doesn't change by itself: the table decides what the rest restores.).
- Anchor: `campRest`, `REST_KINDS`.

### Map (switch back)
- What: Players leave the camp view for the board with the camp bar `Map`; GM uses `Back to the map` (live) or `Close the preview`. Players cannot close the party's camp, only toggle with `Camp` on the main bar.
- Anchor: `campButton`, `campBarSync`.

## Party, shop, purse, loot

### Party
- What: Floating window `Party` (open-treasure-chest icon), tablist aria-label "Party" with tabs Purse / Shop / Loot (Loot GM only; ArrowLeft/Right move between tabs).
- Where: main bar button `Party` (coins icon). Tooltip GM "The party purse, the shops and loot"; player "The party purse", or "The <shop> is open: the party purse and the shop". A pip "Open" shows when a shop is open for players. DM popover Tools > More > `Party`.
- Anchor: `openParty`, `renderParty`, `partyTabs`.

### Purse (tab)
- GM: number fields per coin ("Party purse <coin>"), list "Unclaimed" with `Claim` (backpack, players, title `Put <item> on <sheet name>`) and X (title "Take it out of the purse", GM). Players see the wallet line. Empty "No unclaimed things." Needs a claimed character: toast "Make or claim a character first: claimed things go on your sheet."
- Money per system: dnd5e Coins (cp, sp, ep, gp, pp; ep spent but never given as change); pf2e Coins (cp, sp, gp, pp); daggerheart Gold (handfuls, bags, chests = 1/10/100); coc and v5 Cash ($); generic Money; shadowrun Nuyen (yen, on sheet); blades Coin (max 4 on sheet, stash up to 40). pbta, savage, fate have no money: GM names it ("What does this table pay with?", placeholder "coin", max 20, `Save`, pencil "Rename the money"); until then "No money yet." / "Name the money first." with `Go to the Purse`.

### Shop (tab)
- Players: title of the open shop, wallet "<name>: ...", list with price, "<n> left" or "sold out", `Buy` (coins; title "Not enough money" when short), `Sell` rows (title "Sell one <item> for <price>"); drag items from sheet onto the list also sells. Toast "<shop> doesn't buy anything." for no-buy shops.
- GM: segmented `Setup` / `Live`. Live: `Open the shop` (select "Shop to open") / `Close the shop`, "Sales" list (latest 8) with `Undo` ("Money back, the item off the sheet, the stock back" / "The item back on the sheet, the money back to the shop") and badge "Undone". Setup: select "Shop to set up", `New shop` (sparkles), `Delete` (confirm "Delete <name> and its stock list?"), Shop name (placeholder "The Gilded Scale", max 40), "Markup (+) or discount (-) %" (-90..500, step 5), "Buys back at" checkbox + % (0-100, default 50; off = does not buy), item rows (name max 60, price, stock with placeholder infinity "empty for unlimited", X "Take it out of the shop", "sells for ..."), `Add item`, drop zone hint "Drag items here from the Library, or add them by name."
- Limits: 12 shops ("That is plenty of shops: delete one first."), 80 items per shop, price cap 99,999,999; only one shop open at a time. Wrong system item: "That item belongs to <System>."
- Anchor: `renderShopTab`, `shopLiveTab`, `shopSetupTab`, `shopBuy`, `shopSell`.

### Loot (tab, GM)
- Field "Coins, split evenly over <names>" (placeholders "120 gp 5 sp" dnd5e/pf2e, "3 bags 4 handfuls" daggerheart, "40" others), per-character "shares the coins" checkboxes, item list (drop from Library or a sheet, or "Add by name, then Enter", max 60), X "Take it off the loot", `Hand out` (open-treasure-chest; title "Coins to the party, the remainder and the items to the purse, and a loot card in the chat"). Toasts "Add coins or items to the loot first.", "That's too much loot at once: hand out part of it first." (50,000 chars). Items dragged from a sheet leave that sheet on hand-out.
- Players claiming and buying go through the GM (`askGM`): row "Waiting for the GM..." with `Cancel` (title "Ask the GM not to do it. If it went through already, you hear what happened.").

## Music (in the VTT)

### Music (window and speaker)
- What: The table's live music from Critter Sounds, streamed by WebRTC (stereo Opus). No music files are stored in the VTT UI any more.
- Where: GM: main bar button `Music` (lyre; label shows playing title up to 22 chars). Window `Music`, section "Music code". Players: speaker popover (`#soundPop`), section "Music".
- Who: GM sees code and everything. Everyone sees status and volume. Solo: "Open a lobby to play music for the table." Browser without Homebase: "Music for the table comes from the Critter Sounds app, which connects through Homebase. Play in the Critter VTT desktop app or through a Homebase server to use it."
- Code: `<LOBBYCODE>-<first 5>-<rest>` (10-char key from ABCDEFGHJKLMNPQRSTUVWXYZ23456789), blurred until clicked 3 times ("Click N more times to show it"). `Copy` (title "Copy the music code", toast "Music code copied."), `Hide it again`, `Make a new code` (hint "A new code stops the old one from working."). Message "This lobby's music code was made on another computer. Make a new one to see it here." Hint "Open Critter Sounds and enter this code. It plays for everyone at the table; pick tracks, effects and volume there."
- Status (`mlvStatus`): "Live from <app>", title or "Nothing playing", "Connecting...", "Click anywhere on the page to hear it.", "Playing live for everyone", "Paused", "Stopped", "Its remote key doesn't match this lobby's.". Credit line and "Effects: ..." list.
- Volume: "Your volume", mute button titled "Mute the music"/"Unmute the music", range aria-label "Your music volume" 0-100 (default 0.7; `tt.musVol`, `tt.musMuted`). Checkbox "Hear the music's effects (just for you)" (`tt.mlvFx`). Players also "Show what played in the chat" (`tt.soundNotes`); empty "No music is playing right now."
- Effects (MUSICFX, run on each listener's computer; controlled in Critter Sounds, not the VTT): Reverb, Convolution space, Echo, Old radio, Vinyl crackle, Tape warble, Muffled, Lo-fi, Tremolo, Even out loudness, Overdrive, Chorus, Flanger, Auto-pan, Stereo width. Spaces: Great hall, Cathedral, Cave, Wooden room, Plate, Spring tank, Your own impulse file.
- Network: STUN `stun.l.google.com:19302`, `stun.cloudflare.com:3478`; no TURN. A page plays an offer only if its key hash matches `MUS.lk`.
- Remote link: `onMusicCmd` (room message `music` with key) ops play, pause, toggle, next, prev, seek, volume, loop, shuffle, stop; replies `music-ack`; only the music lead executes; errors "wrong key", "unknown command".
- Doc `state/music`: up to 60 tracks, 12 MB each, 200000-byte chunks, loop all/one/off, shuffle, `tv` table volume.
- Systems: all. Phone: speaker popover same. Anchor: `renderMusWin`, `mlvStatus`, `MUSICLIVE START`, `MUSICFX START`, `MFX_LIST`.

## Table tools

### Random tables
- What: Quick rolls in DM popover Tools tab, section "Random tables".
- Buttons: `Encounter` with select "Range" (dnd5e up to CR 1/2, 1, 2, 4, 8, 13, 20; pf2e around level 1-12; daggerheart Tier 1-4; others any), `Roll loot` with "Loot range" (dnd5e any rarity / common / uncommon / rare / very rare / legendary; pf2e up to level 1-12; others any), `Name`, `Weather` (12 lines), plus one ghost button per own table. Result text then `Post to the table` (chat, 500 chars; toast "Posted.").
- `Your own tables` (details): per table `Edit`/`Delete`; inputs "Table name" (placeholder 'Table name, like "Tavern rumours"', max 40) and "Table entries" (placeholder "One entry per line. [[1d6]] rolls dice inside an entry.", 6000 chars); `Save the table`. Max 40 tables.
- Messages: "Encounter: add some NPCs to the Library first.", "Encounter: nothing fits that range.", "Loot: a pouch of coins.", "<table> has no lines yet."
- Who: GM. Systems: encounter and loot use SRD data (dnd5e, pf2e, daggerheart, blades, fate) plus the table's own NPCs. Anchor: `rollTable`, DM toolkit ~13059.

### Encounter builder
- What: Floating window `Encounter builder` (crossed-swords), GM only. DM popover Tools > More > `Encounter builder`.
- Budget systems: dnd5e (SRD 5.2 XP: Low / Moderate / High / Beyond high), pf2e (Trivial / Low / Moderate / Severe / Extreme / Beyond extreme), daggerheart (battle points = 3 x PCs + 2 + adjustments; costs minion 1, social 1, support 1, horde 2, ranged 2, skulk 2, standard 2, leader 3, bruiser 4, solo 5; "Under budget" / "On budget" / "Over budget"). Others: no rating.
- Controls: Party list (`From the sheets`, "takes part", Name max 30, "Lv" 1-20 (daggerheart 1-10), remove, `Add a character` max 10); message "Tick at least one character in the party."; meter aria-label "Difficulty"; daggerheart options "Easier or shorter fight (-1)", "Adversaries deal +1d4 damage (-2)", "Harder or longer fight (+2)"; dnd5e radios "Average HP"/"Rolled HP"; pf2e hint "Creatures arrive with the HP their stat block lists."; rows "n x" name, "One fewer"/"One more"/remove (max 20 per row, 20 rows, 30 total: toast "At most 30 creatures in one encounter."); "Name this encounter" (max 40); search "Search creatures to add" (SRD plus "Your NPC"); `Place on the board`, `Save for later`/`Save changes`, `New`. Saved list "Encounters" (name button title "Open in the encounter builder", place button title "Place on the board", delete with two clicks "Click again to delete"; empty "Encounters you save in the builder wait here."). Toasts "Add creatures first.", `Saved "<name>" with the table's scenes.`, `That encounter is for <System>.`
- Placement: ghost outline; chip aria-label "Encounter": "Place N creature(s): click|tap the board", "Spread" slider 1-3 step 0.25 (wheel too), `Drop here`, `Cancel`; Esc cancels; touch: finger moves outline, `Drop here` places. Creates hidden NPC sheets and tokens; toast "N creatures are on the board, hidden from the players."; undoable. Then `Reveal` (eyeball) and `Roll initiative` (rolling-dices), X `Close`. Toasts "Reveal the scene to the players first, then roll initiative.", "Reveal these creatures first, then roll their initiative.", "Go to the scene with these creatures to roll their initiative.", "N hidden creature(s) or group(s) were left out of initiative."
- Phone: chip sits at the top under the reveal bar. Anchor: `openEncounter`, `ENC_MAX`, `encChip`.

## Notes and handouts

### Notes
- What: Floating `Notes` window (quill): sessions as tiles, then a notebook of one-paragraph blocks.
- Where: main bar `Notes` (pip when the GM shares something; toast `The GM shared a note: <title>. It's in your Notes.`). Tabs for the GM: `My notes`, `Handouts`; players only "mine". Close button aria-label "Close the notes".
- Tool bar: `Sessions` back button (title "All sessions, as tiles"), search "Search your notes" (Esc clears), switch "Aa" (title "Match upper and lower case"), photo button (title "Add pictures to your notes (or paste or drop them in)"), doodle button (title "Draw a doodle (drawings dragged from the board land here too)"), plus menu (title "Add a picture or a doodle": `A picture`, `A doodle`), scroll-quill button (title "Word documents: export and import") with menu `Export to Word` (Every session as a heading, your notes under it), `Import a document` (Word (.docx), Markdown or text: you see what goes where first), `How to format a document` (Headings, paragraphs, lists and pictures).
- Tiles: newest first, "Now" on the live session, cover pictures; right-click `Open`, GM `Rename the session`. Hint "Open a session to read and write its notes. Drag rolls and messages from the chat onto a tile or into a session; drag a note into the chat to share it."
- Notes: text max 8000, title 80, image width 10-100; markdown subset (# ## ###, bold, italic, strike, code, https links, lists, quotes, rules). Solo `tt.notes`; lobby docs `notes/<id>`. Toast "Your notes are too big to keep in this browser. Remove a picture or two."
- Systems: all. Phone: full-screen page. Anchor: `openNotes`, `renderNotes`, `renderNoteTool`, `renderNotesMenu`, `exportNotesDocx`, `openNotesHelp`.

### Handouts
- What: GM tab `Handouts` in Notes; compose and show to all or chosen players. Fields title (60), text (4000), picture (jpeg/png/webp, up to 1000 px wide, under 400000 chars), `to` all or up to 30 players. Players receive them as notes. Old handouts migrate (`migrateHandouts`). Anchor: `renderHandouts`, `renderShowPop`, `openNoteView`, `openBoardNote`.

### Doodle
- Canvas aria-label "Doodle", colours ("Colour <c>"), line sizes ("Line <s>"), titles "Draw on your doodle", "A doodle for your notes". Anchor: `openDoodle`.

## Cards

### Cards (tray)
- What: Decks, hands, discards and cards on the board. A bottom tray (aria-label "Cards") with toggle (title "Hide the cards"/"Show the cards"), deck tabs (suffix "(yours)" or "<name>'s"), hand fan (aria-label "Your hand: N cards"), deck and discard stacks (click or right-click for the menu), count `Cards` or "N cards" when shut.
- Deck kinds: Playing cards with jokers, Playing cards, no jokers, Tarot (78 cards), and own designs ("(your design, N cards)").
- GM cog (title "Cards for the table: new deck, clear, badges"): `New deck...`, `Versus game...`, `Deck designer...`, "<deck>: look at <name>'s hand", `Clear the cards off this scene`, "<deck>: <name>'s hand back", "Card badges on tokens: on/off", "Four-colour suits (this device): on/off".
- Deck menu: `Draw a card`, `Draw several...`, `Deal...`, `Look at the top cards...`, `Search the deck` (owner/GM), `Gather all cards and shuffle` (confirm "Gather every hand and table card?"), `Put this deck away` (confirm "Remove the deck and all its cards?"), `Whose is <deck>?` (owner). Discard menu: `Look through`. Hand card menu: `Play face up`, `Play face down`, `Discard`, `Show everyone`, "Only the GM knows this card" (blind cards), `Sort my hand`/"Keep the order I drew", `Turn face down`/`Turn face up`, `Take into your hand`, `Bring to front`, `Send to back`; show to one person: toast "Shown to <name> only."
- Dialogs: "New deck of cards" (Kind, "Name (optional)" placeholder 'Like "Fate deck" or "Initiative"', Hands: "The GM sees every hand" / "Hidden from the GM too (versus)", "Belongs to"), "Versus game" (Name placeholder 'Like "Poker night"', "Cards each" 0-10, card mat checkbox "Use a card mat on this scene (felt, cards snap to a loose grid)", toast "Pick two players or more."), "Deal from <deck>" (From top of deck or discard, "Cards each" 1-10, How; toast "Pick who gets cards."), "Look at the top" (1-10), "Discard pile", "Top of <deck>" ("Newest first. Only you see this.").
- Rules: every card is in exactly one place; only the elected GM writer moves cards, players ask (`askGM`); toasts "Still drawing your last card..." / "Still working on that...", "That card isn't on the board any more." and "has moved: nothing changed."
- Who: all play; GM manages decks. Systems: all. Anchor: `renderCardTray`, `cardsAsk`, `CARD_DESIGNS`.

### Deck designer
- What: Window `Deck designer`: Library of own designs, `New design`, `Import .critterdeck` (toast "Deck imported."), `Discard`/"Discard it?", "Open and save". Editor: `Library` back (title "Back to your designs (saves first)"), Deck name (default "My deck"), "Card size", "Frame colour", `Darken it`, Description (placeholder "What this deck is for (optional)"), Back colour/pattern/emblem/picture (`Back picture...`, `Change back picture`, `No back picture`), "The selected card", "The back", `Add card`, `New card`, `Paste CSV`. Files `.critterdeck`. Anchor: `openDecks`, `renderDecks`, `renderDeckEditor`.

## Trackers, turns, bookkeeping

### Trackers (Fear and Clocks)
- Window with `Clocks` section: "Clock name", "Segments", `Add clock`, `Remove`, empty "No clocks yet." / "Add a clock to track a threat, a project or a countdown." Daggerheart only: "Fear" 12 pips (aria-label "Fear N", GM only; hint "The GM gains a Fear whenever a player rolls with Fear."), `Spend a Fear`, toast "The GM spends a Fear." Hidden for solo shared mode; shown when daggerheart, clocks exist or opened. Anchor: `renderTrackers`, `TRK`.

### Turn order
- Window shows when a fight is active; "Initiative opens when the lobby owner starts a fight." Rows: `Roll initiative`, `Move up`, `Remove from the order`, NPC name field (aria-label "NPC name"). Toast "It's your turn." (sound, vibration, away alert); condition reminders `<name>: <conditions> to deal with this turn.` Anchor: `renderTurns`, `advanceTurn`, `groupInitiative`.

### System bookkeeping after a roll
- What: `systemHooks(roll, res, ctx)` edits the rolling sheet. Toasts: daggerheart "You gain a Hope.", "Critical success: you gain a Hope and clear a Stress.", "The GM gains a Fear."; blades "You pushed yourself: 2 stress."; v5 "Rouse check passed. Hunger holds."; "Highlighted stat: mark experience." (blades/pbta style). Anchor: `systemHooks`, `editSheet`.

### Phone dice panel
- What: On phones (`body.mob`) the board, dice and chat stay; everything else sits behind a burger (aria-label "Menu: tools, sheets, notes, the Library and more", close "Close the menu"); windows open full-screen; swipe left/right or the back arrow closes one. Anchor: `mobBuild`, `mobPlace`, `MOB_LABELS`.

## Desktop app (`crittervtt-desktop/app/`, Electron 1.x)

### Window and menus
- Frameless window with Critter's own title bar (`titlebar.html`, own view; takes page theme colours); the arrow next to the logo opens the Critter menu. Menu: `New window` (Ctrl+N), `Second seat on this computer` (separate player for testing or hot-seat), `Music Link` (own window), `Homebase...` (switch Homebase), View (Reload Ctrl+R, Full screen F11, Actual size Ctrl+0, Zoom in Ctrl+=, Zoom out Ctrl+-, Developer tools Ctrl+Shift+I), `Cloudflare dashboard`, `Quit Critter VTT`. External links open in the browser (`setWindowOpenHandler`).
- Homebase: built-in address in `homebase.config.json` (live.crittervtt.com); can be changed to "Your own Homebase server".

### Saves folder
- GM's own saves: first start asks for a saves folder (suggested Documents > Critter Saves); remembered in `critter-settings.json` in the app data folder. IPC `saves:info/pick/read/write/list/remove/open` (only .json/.txt inside the folder). Layout `<lobby>/index.json`, `latest.json`, `saves/`, `pictures/`. Saves: "Latest" a few seconds after changes, a dated one every 10 min, named saves (Save button, Ctrl+S, session start/end). Browsers: folder access or IndexedDB.

### Updates and installer
- `updater.js` (electron-updater) checks the repo's latest release at start; gear > Updates can switch it off; menu items `Check for updates` (gear, Critter VTT menu, Help, title bar menu). Popup `update.html` lists up to five changes, `Update now`, `Later`, `Skip this version`, shows download progress; installs inside the app, then "Update successful".
- Installer: `Critter Setup` (C# program in `installer/`, packed by `pack.mjs`; settings from `package.json` `critterSetup`). Release needs `.exe`, `.blockmap`, `latest.yml`. Test hooks `UPDATE_TEST_FEED`, `UPDATE_TEST_VERSION`, `SETUP_TEST=1`.

### Offline and moving
- `sw.js` keeps the page, fonts, cannon/three libs and the camp RectAreaLight script (preloaded at install via `EARLY`) per version; live paths `/ws /stats /ddb /health /api` are never cached. `move.js` offers to move data from `critter.poly-chrome.cc` to `live.crittervtt.com` (localStorage and IndexedDB via postMessage).
- Dev: `CB_DEV_URL=http://localhost:8787/ npx electron .`; `HOMEBASE_SERVER=<url> node build.mjs`.

## Android player app (`crittervtt-desktop/android/`)
- What: Join-only WebView shell of live.crittervtt.com (page sees `?app=player` and `CritterPlayer` in user agent); opens on "Join a table". Campaigns, saves and table setup stay on desktop/web. Updates to the page arrive without a new app.
- Behaviour: back closes sheet/menu/dialog first, then backgrounds the app; picture uploads use the phone picker; other links open in the browser; invite links `live.crittervtt.com/#CODE` open in the app; screen stays on.
- Permissions: INTERNET, ACCESS_NETWORK_STATE, VIBRATE, POST_NOTIFICATIONS, REQUEST_INSTALL_PACKAGES. versionCode 10, versionName 1.4.0.
- Self-update: checks at open (6 h max) `releases/latest/download/critter-player.json`; offers Update, Later, Skip this one; Android asks to allow installs from Critter VTT the first time. Build: `python build.py` (Java 17, SDK 35, build-tools 35.0.0), signing key in `%USERPROFILE%\.critter\`.

## Homebase (self-hosting and Cloudflare)

### Cloudflare Homebase
- Setup: double-click `homebase-cloudflare/setup-homebase.cmd` (runs `node setup.mjs`, then `pause`): builds app, signs in to Cloudflare (Wrangler), asks for a workers.dev subdomain on new accounts, checks the address, saves it to `app/homebase.config.json`, builds `Critter Setup 1.0.0.exe`. Needs Node.js and a free Cloudflare account. Re-run to update. `npm run deploy` rebuilds www and publishes the Worker (no installer).
- Worker name `critboard-homebase`; browser players open `https://critboard-homebase.<subdomain>.workers.dev`. Routes: `/ws`, `/health` (and `/api/health`), `POST /ddb`, `/stats` (hourly counts by message kind, rows written, connections, estimate of today's free-plan share; no lobby codes or players), static app.
- Free plan figures stated: 100,000 requests/day, 13,000 GB-seconds, 100,000 row writes, 5 million row reads, 5 GB storage; about 29 hours of open table a day.

### Self-hosted server (`homebase-server/server.mjs`)
- Run: `start-homebase.cmd` or `npm install` then `node server.mjs --port 8787`. Flags (each also as env `HOMEBASE_<NAME>`): `--port` (8787), `--data` (default `homebase-data` next to the script), `--www` (default `../app/www`), `--autosave-minutes` (10), `--trust-proxy` (or `HOMEBASE_TRUST_PROXY=1`, use X-Forwarded-For). Data: tables as JSON per scope, autosaves in `<data>/saves/<lobby>/`, uploaded music in `<data>/audio/`. Routes: `/ws`, `/health`, `POST /ddb`, static files. In the app: Critter menu > `Homebase...` > "Your own Homebase server" and `http://<address>:8787`. Players outside the home network need port forwarding, a VPN such as Tailscale or a rented server.
- Autosave retention (both backends): 12 newest, newest per day for a week, 20 newest named.

### Music Link (`/music`)
- Standalone page (`music-link.html`, built to `www/music.html`), also `Critter menu > Music Link` (own window). Enter the lobby code to listen on another device (speaker computer, phone, OBS capture); the remote key (part after the lobby code) also allows play, pause, skip, seek, pick tracks, table volume. Shortcut `music#CODE/KEY`.

### Critter Sounds touchpoints
- Critter Sounds (`music/`, separate repo) joins the lobby room with presence `{dj:1,...}` on topic `music-live` and streams to each page over WebRTC; Critter plays only a source whose key hash matches. Effects code exists only in the `MUSICFX` block; Sounds copies it at build (`shared/musicfx.js`). `homebase-server/examples/music-remote.mjs` is a reference external client. No TURN relay: very strict networks may fail. Connect with the music code copied from the Music window.

## Found while auditing
- Dead code: `musAddFiles` (~18909) and `musAddLink` (~18929) have no callers; the playlist upload/URL UI is gone but `MUS.list`, `musPlay`/`musNext`/`musSkip`/`musSeek`, `musEl` remain, reachable only through the remote-link `onMusicCmd` ops.
- `mlvStatus` text "Turn on the remote link below to let it play here." (~19364) names a control that does not exist (the key is auto-made by `musNewKey` in `renderMusWin`); a comment near ~19095 mentions "Music > Remote link", not a UI label.
- `musbtn` is built only for the host, yet its tooltip has a dead non-host branch ('Your music volume, mute, and effects on or off'); players use the speaker popover.
- `campBarSync` (~16228-16240) sets `.campactbtn.hidden` false then `host`: redundant, and the `Actions` button is hidden for the GM on the bar. Comment ~16722 says the bar actions cover "rest" while Rest is a separate GM button; `Map` is hidden for the GM.
- README says players "see Music once something plays" and the lobby owner opens `Music`; in code the host button is always shown and players use the speaker popover (not a `Music` bar button).
- README Music Link: `<Homebase address>/music`. No `/music` route is in `worker.js` or `server.mjs`; it relies on static file serving of `music.html` (written by `build.mjs`). Whether `/music` without `.html` resolves was not tested.
- README Android says versionName 1.4.0 and AGENTS.md says the Electron app is v1.4.0 while the repo log shows release 1.6.0; the setup script text says it builds `Critter Setup 1.0.0.exe`. Version numbers in docs are stale.
- AGENTS.md anchor table is stale (e.g. Notes window now ~21691, not 16139; music blocks ~18786-19376, not 15543-15829).
- Camp needs WebGL and three.js from jsdelivr: without them there is no fallback ("This device can't draw the camp (no WebGL)."); window lights use `RectAreaLightUniformsLib` from jsdelivr, cached offline only if it was fetched once while online (`sw.js` `EARLY`).
- Money: pbta, savage and fate have no shop/loot until the GM names a currency; Shop and Loot tabs show "Name the money first." (players "No money yet.") with no hint in the Party tab bar.
- `cardsAsk` dev check toast "Cards check (dev): ..." (~21170) can show to players if a card is in two places.
- Package script `npm test` does not exist (known); real test is `homebase-server/examples/protocol-test.mjs`.
- Not fully read (thin coverage): deck designer internals, Word import preview (`openImportPreview`), handouts compose UI, trackers beyond Fear/Clocks, phone dice panel details, `renderSearch`.

---

# Part: p5 gaps: deck designer, Word notes, handouts, trackers, turn order, phones, Look/Accessibility, board tools, keys

Source: `crittervtt/crittervtt.html` (23,993 lines). Line numbers are approximate; grep the symbol.
Roles: GM = lobby owner or co-owner (`amGM()` = `isHost()`); solo = no lobby, same powers as GM.

## Deck designer

### Deck designer
- What: GM-only design tool for card decks. Design in a personal library, then put a frozen copy on the table, then deal decks from it.
- Where: cards menu (cog button "Cards for the table: new deck, clear, badges") > `Deck designer…` (icon pencil-ruler, `cardsGmMenu` ~21329). Window `deckWin`, title "Deck designer", via `shopWinOpen`. Closing flushes the save.
- Who: GM, co-owner, solo. Others: toast "Only the GM designs decks."
- Systems: all.
- Phone-tablet: normal floating window or full page; the `Folder → cards` button is hidden on phones (class dkfolder).
- Anchor: `openDecks` ~22699, `renderDecks`, `ED`.

### Your library (deck designer list)
- What: Header "Your own decks: design them here, then put a copy on the table. The copy stays as it is until you update it." Buttons `New design` (primary), `Import .critterdeck` (accepts .critterdeck, application/json; max 30 MB; toast "Deck imported."; bad file "That isn't a Critter deck file.").
- Where: per row: `Edit`; `Add to table` / `Update on table` (tooltips "Put a frozen copy of this design on the table" / "Replace the table's copy with this design (its decks are gathered and shuffled)"); `Export` ("Save as a .critterdeck file"); `Delete` (two-step "Delete for good?"; refused while a deck on the table uses the design). Detail line `N cards · Size · on the table`. Hint `Pictures: X of 24 MB used.` Empty: "No designs yet." Crash rescue row: "<name>: not saved", "Kept on this computer when Critter VTT closed, <date>", `Open and save`, `Discard` ("Discard it?").
- Where (table): list "On this table": `New deck` ("Deal out a deck of this design", opens `cardNewDlg(id)`), `Take off` ("Take it off?"; disabled with tooltip "A deck uses this design: remove the deck first"). Empty "No designs on the table yet." Detail `N cards · N decks out`.
- Who: GM.
- Systems: all.
- Anchor: `renderDecks` ~22700, `deckToTable`, `deckExport`/`deckRestore` (table copies are in backups).

### Design editor (deck designer)
- What: edits one design. Top bar `Library` ("Back to your designs (saves first)") and status "Saving…" / "Not saved" / "Not saved yet" / "Saved · pictures X of 8 MB". Autosave 1.5 s after the last edit, retry after 3 s; after 5 s of failed saves a draft is kept in IndexedDB; `beforeunload` flushes and prompts.
- Where: deck fields Name (default "My deck", max 40), Size (Poker 63 x 88 mm, Tarot 70 x 121 mm, Mini 44 x 63 mm, Square), Frame colour (colour input; contrast line "Contrast X:1: easy to read." or "...on the card: too light for its text." plus `Darken it` under 4.5:1 against paper #fbfaf6; default #1f4e8c), Description (max 300, "What this deck is for (optional)"). Back: Back colour (#1f4e8c), Pattern (Dots / Lines / Grid / Plain; default Dots), Emblem (20: star swirl, sparkles, crown, fleur de lys, dragon spiral, moon, sun, skull crossed bones, card ace spades, coins, gem pendant, crossed swords, magic swirl, oak leaf, ankh, flame, open treasure chest, spider web, eye target, holy symbol; default star swirl), `Back picture…`/`Change back picture`, `No back picture`. Live preview images alt "The selected card" / "The back".
- Where (cards): `Add card` (new "New card"), `Paste CSV` ("Many cards at once from a spreadsheet"), `Pictures → cards` ("One card per picture, named after the file. You can also drop pictures or a folder here."), `Folder → cards` ("Every picture in a folder becomes a card"). Count "N cards of 200". Card list is a listbox (thumbnail or value, title or "(no title)", xN). Per card "This card": Title (40), Value (4, corner value), Suit or category (20), Copies (1-20), Text (400, placeholder "Short text: **bold**, *italic*, - lists"), `Picture…`/`Change picture`, `No picture`, `Own back…`/`Change own back` ("A back picture for this card only"), `Deck's back`, `Duplicate`, `Remove card`. Dropping pictures or a folder anywhere in the body adds cards in natural filename order. A new design starts with one card "First card".
- Where (CSV): dialog "Paste cards", textarea aria-label "Cards as CSV", placeholder `title,text,value,suit,copies` plus example, hint "One card per line: title, text, value, suit, copies. Commas, tabs or semicolons; text with commas goes in "quotes". From a spreadsheet: copy the columns and paste.", button `Add cards`. Header line starting `title` skipped; `\n` in text becomes a newline; copies clamped 1-20.
- Limits: `DECK_MAX` 200 cards, `DECK_PACK` 500,000 B per picture pack (max 64 packs), `DECK_TEXT` 300,000, `DECK_ON_TABLE` 12 designs, `DECK_PIC_MAX` 8 MB per design, `DECK_LIB_MAX` 24 MB library, `DECK_TABLE_MAX` 16 MB per table. Pictures shrunk to 400 px; over 8192 px refused ("N pictures couldn't be read or were too big (over 8192 pixels) and were left out."). Card face text: **bold**, *italic*, "- " bullets; font steps 15 / 13.5 / 12 / 11; titles over 26 chars truncated.
- Who: GM.
- Systems: all.
- Anchor: `renderEditor` (in 22327-22922), `cleanDesign`, `handoutImage(f, 400, 45000, 8192)`.

### Sharing a deck design
- What: there is no live share. Sharing is: `Add to table` (frozen copy at `lobbies/<CODE>/decks/<id>`), `Update on table` (resets and shuffles that design's decks, refused while cards are out), `.critterdeck` file (JSON `{critter:'deck', v:1, design, pics}`, filename is the sanitised name). Library lives at `data/users/<uid>/decks/<id>` or IndexedDB `critter-decks` (solo).
- Where: toasts "The table holds 12 designs: take one off first.", "Cards of this design are out (in hands, discards or on the board). Gather them first: Reset in the deck's menu.", "<name> is on the table. New deck… in the cards menu deals it out." Orphan picture packs swept after 10 minutes.
- Who: GM.
- Systems: all.
- Anchor: `deckToTable`, `deckExportFile` ~22649.

## Word documents and notes

### Word documents: export and import (Notes window)
- What: per-person conversion between your notes and a .docx. Needs internet (JSZip from a CDN).
- Where: Notes window ("Notes", close aria-label "Close the notes") toolbar, scroll-quill button `Word documents: export and import`. Menu: `Export to Word` ("Every session as a heading, your notes under it"), `Import a document` ("Word (.docx), Markdown or text: you see what goes where first"), `How to format a document` ("Headings, paragraphs, lists and pictures").
- Who: everyone with notes (player, GM, co-owner, solo; spectators have no notes).
- Systems: all.
- Phone-tablet: same menu inside the Notes page.
- Anchor: `renderNotesMenu` ~21800, `exportNotesDocx`, `pickNotesImport`, `parseDocx`, `getJSZip`.

### Export to Word
- What: file `<camp-slug>-notes-YYYY-MM-DD.docx`; title `<campaign or Critter VTT>: <name>’s notes`. Saved with `saveBlob` (desktop save dialog, else download), toast "Saved <file>". Empty: "Your notes are empty: nothing to export yet." Errors "Couldn't load the zip packer. Check your connection." / "The document couldn't be made."
- Where (converts): each session = Heading 1 plus small credit line (date/time); note picture first (JPEG/PNG only, max 576 px wide); note title = Heading 3; kind head = Heading 2; roll entries as "X rolled label: total (expr)"; markdown # / ## / ### become headings, "- " bullets, "1." numbered, quotes, `---` as centred "* * *"; inline **bold**, __bold__, *italic*, _italic_, ~~strike~~, `code` (Consolas), links as blue underlined text with " (url)". Credit line "from the GM" for GM notes, else the author.
- Who: everyone with notes.
- Systems: all.
- Anchor: `exportNotesDocx`.

### Import a document (preview)
- What: pick .docx, .md, .markdown or .txt; a preview dialog shows what goes where before anything is added.
- Where: dialog "Import into your notes", hint "From <file>: N notes in N parts. Choose where each part goes." One row per part (title or "Before the first Heading 1" / "Untitled", note count, pictures count, "matched to a session" / "heading kept") with a select "Outside the sessions"/"My notes" plus every session. Matching (`matchSession`): session label, name contained in title, or number ("Session 3", "3", "Sitzung 3"). Unmatched heading kept as a head note; part goes to the default session. Buttons `How should the document look?`, `Cancel`, `Add N notes`; toast "N notes added from <file>."; opens My notes in book view. Notes clamped to 8000 chars, head text 80. Errors: "That file couldn't be read. Is it a Word document (.docx), Markdown or text?" / "Couldn't load the zip reader. Check your connection."
- What converts (docx): Heading 1 = session; Heading 2/3 = headings (matched by style name or outline level, so any language); each paragraph = one note; lists stay one note (nesting 2 spaces per level, bullet vs ordered from numbering format); bold/italic/strike/http(s) links kept; colours, fonts and sizes dropped; title, subtitle and "critter credit" styles skipped; quote styles become "> "; tables become one line per row, cells joined by a vertical bar; paragraph of only ---, *** or ___ becomes a divider; pictures (png/jpg/gif/bmp/webp via DrawingML or VML) shrunk and become picture notes; headers, footers, comments and deleted (tracked) text left out, inserted text kept. Markdown/txt: `#` session, `##`/`###` headings, blank line separates notes.
- Who: everyone with notes.
- Systems: all.
- Anchor: `openImportPreview`, `parseDocx`, `matchSession`, `defaultSessKey`.

### How should the document look? (help and template)
- What: dialog "Bringing notes in from a document" with `Download the template` (saves `critter-notes-template.docx`: "Session 1: The Sunken Crown", "Session 2"), `Close`, `Import a document…`. Tip: Google Docs via File > Download > Microsoft Word (.docx).
- Who: everyone with notes.
- Systems: all.
- Anchor: help builder next to `pickNotesImport`.

## Handouts

### Handouts (Notes window tab)
- What: GM prepares notes ahead and shows them to everyone or chosen players; a copy lands in each player's notes marked DM; can be pinned to the board.
- Where: Notes window tab `Handouts` (next to `My notes`), also DM tools "More" row button `Handouts` (`openNotes('handouts')`). Empty hint: "Write handouts ahead of time. Show them to everyone or to some players when the moment comes: a copy lands in their notes, marked DM. Pin one to the board and players can open it with a double-click." Hint on new: "Handouts are yours until you show them."
- Who: GM and co-owner (players only see the My notes tab).
- Systems: all.
- Phone-tablet: inside the Notes page.
- Anchor: `renderNotes` ~21700-21830 (tab `tt.notesTab`), handouts UI ~23265-23402, `migrateHandouts`.

### New and edit handout
- What: `+ New handout`; form with title (placeholder `Title, e.g. "The innkeeper's letter"`, max 80), text (6 rows, max 8000, placeholder "Markdown works: **bold**, *italic*, # heading, - list"), `Add a picture` (shrunk by `handoutImage`; error "That picture could not be used."), `Remove picture`, `Cancel`, `Save handout`.
- Where: card buttons `Show to…` (primary, lobby only), `Pin to the board` / `Pinned` (disabled when pinned), `Change`, `Delete` ("Sure?"; also removes pins). Status line: "Shown to everyone" / "Shown to <names>" / "Not shown yet", plus "pinned to the board" and "N in players' notes".
- Who: GM.
- Systems: all.
- Anchor: handout editor ~23265.

### Show to… (handout)
- What: popup `Show "<title>" to` with `Everyone`, one checkbox per player (disabled and "(has it)" when already shown), `Show to the ones ticked`; hint "No players set up yet (GM tools › Players)." Toasts "Shown to everyone. It's in their notes now." / "Shown to N players. It's in their notes now." / "They already have it." Edits propagate to copies the player has not edited (`!pe`) and to pins.
- Who: GM.
- Systems: all.
- Anchor: ~23227-23265.

### Pin to the board (handout)
- What: board shape `{t:'note', nid, title, text<=6000, img, w:0}` at screen centre minus 190 px; toast "Pinned to the board. Players double-click it to read it; it goes into their notes." Drawn as a parchment icon with title (26 chars). Context menu entry `Read it`.
- Where: GM double-click opens the editor; players open the viewer (`noteView`, `Close`) and the handout is copied into their notes (from board, "GM") with toast "Added to your notes." (not for spectators).
- Who: GM pins; players read.
- Systems: all.
- Anchor: `openBoardNote`, `boardOpenAt`.

## Trackers

### Trackers window (Fear and Clocks)
- What: the only two trackers. Window `trackWin` (floating, setting `trackers`). Shown when system is Daggerheart, or any clock exists, or the host opened it; hidden by its close button (`tt.trkHidden`) and in an unconnected shared lobby.
- Where: Fear section (Daggerheart only): heading "Fear", hint "The GM gains a Fear whenever a player rolls with Fear.", 12 pips (aria-label "Fear 1" to "Fear 12", clicking the current top pip lowers by one), count, GM button `Spend a Fear` (toast "The GM spends a Fear."). Clocks section: heading "Clocks"; empty "Add a clock to track a threat, a project or a countdown." (GM) / "No clocks yet." (players); each clock: SVG wedge circle (aria-label "N of M", click a wedge to set fill), name (40, default "Clock"), "fill / seg", `Remove` (GM). Add form (GM): input "Clock name" (max 40), select "Segments" (4, 6, 8, 10, 12 segments), `Add clock`. Chat bar button toggles the window (`renderChatBar`).
- Who: GM and co-owner edit; players read only (pips disabled, no add/remove). Fear max 12, min 0. A Daggerheart roll "with Fear" adds 1 Fear automatically (`systemHooks`).
- Systems: Fear only in daggerheart; Clocks all.
- Phone-tablet: full-page window from the burger menu.
- Anchor: `renderTrackers` ~23416, `addFear`, `clockSvg`, `TRK`.

## Turn order

### Turn order (window)
- What: initiative list, rounds, reminders. Title "Turn order · round N" or "Spotlight · scene N" in spotlight systems.
- Where: window `turnWin`; hidden by its close (`turnHidden`). Rows: marker, value (GM edits as a number input aria-label "<name> initiative"; others read), name, roll button (icon dice, "Roll initiative", aria-label "Roll initiative for <name>"; own row or NPC for GM), up arrow `↑` "Move up" (GM, spotlight), `×` "Remove from the order" (GM or own row), condition icons (first 4, "+N"). Clicking a row (GM) jumps to it and runs end/start condition ticks. Footer: `Roll initiative` / `Join (<note> <value>)` / `Join` (primary, when you are not in the list); GM `Previous`, `Next turn` (`Pass the spotlight` in spot mode), `Deal cards` (cards mode), form "Add an NPC or monster" (30) with number "Bonus" ("Value" in value mode, hidden in spot mode) and `Add`; `End the fight` (two-step "Click again to end"). Empty "Nobody has joined yet." Rolling NPCs auto-roll on add (roll mode).
- Hints by mode: roll "Roll initiative from your sheet or with the button below."; value "Join with your <note> from your sheet."; cards "The lobby owner deals action cards each round. Highest card acts first; a Joker acts whenever it likes."; spot "No initiative in this system: the GM passes the spotlight."
- Who: start/stop by GM (`startTurns` via DM tools); GM controls next/previous/edit; players join and roll their own. Before a fight starts: toast "Initiative opens when the lobby owner starts a fight."
- Phone-tablet: full-page window; also token menu `Roll initiative` ("Straight into the turn order").
- Anchor: `renderTurns` ~23588, `advanceTurn`, `joinTurns`, `npcRoll`, `startTurns`, `endTurns`.

### Initiative per system
- generic: roll 1d20 + the sheet stat whose name matches /init/i. dnd5e: 1d20 + DEX modifier + `initb`. pf2e: 1d20 + WIS + (Perception rank + level if trained), note "Perception"; NPC 1d20 + perc. coc: value = DEX (default 50). daggerheart, pbta, blades: spotlight, no initiative. v5: value = Dexterity + Wits (NPC `initv`, default 5). shadowrun: 1d6 + Reaction + Intuition (defaults 3 each). savage: action cards (deck of 52 + 2 Jokers, reshuffled after a Joker, ordered by rank then suit, Joker highest). fate: value = Notice or Empathy skill rating (4 down to 1).
- Ties: value, then bonus, then name. Cards deal at each new round (`dealCards`); a new round also runs `tickTokenConds`.
- Who: all as above. Systems: per list.
- Anchor: `INIT`, `NPC_INIT`, `initForData`, `freshDeck`, `cardRank`.

### Turn reminders and follow view
- What: the card "Reminder for <name> · round N" lists conditions with durations ticking on whoever is up; buttons `Roll`/`Heal` with dice (repeating effects, "Roll the repeating effect now"), `Save` with "DC N" ("Roll the save against this condition"; a pass ends the condition: toast "<condition> ends."; fail logs "The save against <condition> fails (N against DC)"). Players and GM only for their own creatures. Once per turn a toast "<name>: <conditions> to deal with this turn." goes to the owner (GM for NPCs). Your turn: toast "It's your turn.", click sound, buzz; the `Follow whoever has the turn` setting (select tool popover checkbox, `tt.follow`) moves the view to the active token (`followTurn`); `FEEL.turn` raises an alert when the tab is away.
- Who: owner of the creature or the GM.
- Systems: conditions and durations all; per-system condition lists.
- Anchor: `reminderCard`, `tickConds`, `condMeta`, `followTurn`, `turnAlert`.

### Group initiative
- What: token menu entries `Roll group initiative` ("One roll for the whole group"), `Ungroup`, `Select <group>` (`N tokens in this group`). GM only for roll/ungroup; needs a running fight.
- Anchor: `groupInitiative` (token menu in `openTokMenu`). Delay/ready: none; the only reordering is the GM typing a value, `↑` in spotlight, or clicking a row.

## Phone dice panel and phone layout

### Phone layout (body.mob, 760 px and narrower)
- What: `phone = matchMedia('(max-width: 760px)')`. Tool rail, bottom bar, panel header and campaign title move into a full-screen menu: burger button `#mBurger` (aria-label "Menu: tools, sheets, notes, the Library and more"), dialog "Menu" with header, "At the table" grid, "On the board" grid; tool tiles carry their names (`MOB_LABELS`: zoomPct "Reset zoom", boardImgBtn "Export image"). Windows open as full-screen pages; swipe sideways (80 px, within 800 ms) or the back arrow closes a page and returns to the menu; menu close "Close the menu" (title "Back"). Dialog sheets close with a drag down from the top 72 px (past 150 px or 30% of height, or fast).
- Back handling: browser back, Android back gesture and Safari edge swipe close one thing at a time (`critterBack`: context menu, tour, Critter menu, overlays, popovers, menu, windows, start screens); then toast "Go back once more to leave Critter VTT." Android predictive-back preview (`critterBackPeek`); iPhone/iPad home-screen app swipe from the left 22 px edge.
- Tablet: touch screen without mouse, wider than 760 px: `body.tab` (full layout, bigger controls).
- Board gestures (from the Accessibility text): drag one finger to pan, pinch to zoom, double-tap zooms in (x1.8), two-finger tap zooms out, long-press (600 ms) a token/note/door/drawing opens its menu, long-press empty board pings, double-tap a token for its sheet.
- Who: all.
- Anchor: `mobBuild`, `mobPlace`, `mobMenu`, `mobLayout`, `critterBack`, `boardTap`, `boardDoubleTap`.

### Dice panel as a bottom sheet
- What: on phones `#panel` is a sheet with two states: `peek` (dice and roll box in reach) and open (roll log and table). Handle `#sheetGrab` aria-expanded, label "Show the roll log and table" / "Hide the roll log and table". Drag the handle more than 24 px, or swipe the panel body more than 36 px (vertical, 1.5x horizontal) up to open and down to peek; the log scrolls itself when open; a tap after a swipe does not roll a die. Tap dice to build a roll, long-press a die to remove one. `--sheet-h` keeps the floating chat bar above the sheet. Desktop starts open (`setSheet(!phone.matches)`).
- Who: all.
- Anchor: `setSheet` ~23935, `sheetGrab`.

## Look and Accessibility

### Look
- What: this computer's own look. Opened from the Critter VTT menu > Look (dialog "Look"; hint "Your own choices, on this computer. Everyone at the table keeps theirs."). Stored in localStorage `tt.look`; not shared.
- Where (options, defaults): Highlight colour (default `mine` = your player colour; swatches #ff5c00 (Critter VTT's own, stored as `vtt`), #e8584c, #f0a020, #c9a45c, #22c55e, #3cc4c4, #2ea8ff, #4f7dff, #8800ff, #e0568f, `My colour` ("Your player colour, as on your dice and cursor"), plus "Any colour" picker); Second colour (default #3cc4c4; swatches #3cc4c4, #4cc9f0, #7a8cff, #f0a020, #e0568f, #22c55e, #f2c14e, #ffffff, plus picker); Light or dark (`Dark` default / `Light`); Surface tint ("How much the highlight colours the panels and the board.", range 0-14 step 1, default 4); Picture colour ("How far a sheet's portrait spills its colours into its window.": `Off` 0 / `Soft` 0.6 / `Full` 1, default Full); Fonts (default `Easy reading`). Font sets (display + body): Easy reading (Atkinson Hyperlegible Next), Zalando (Zalando Sans Expanded + Zalando Sans), Critter classic (Grenze + Alegreya Sans), Storybook (Fraunces + Nunito), Arcane (Cinzel + Alegreya Sans), Inkwell (Young Serif + Figtree), Pulp (Texturina + Rubik), Neon (Unbounded + Onest), Jolly Roger (Pirata One + Outfit), Studio (Syne + Bricolage Grotesque), Dyslexia-friendly (OpenDyslexic, Lexend fallback), and `Game system fonts` (each system's own type; value `system`). Buttons `Back to Critter VTT's look` (clears `tt.look`) and `Done`. Font sets load from Google Fonts (need internet).
- Who: everyone, per device.
- Systems: fonts: `system` option follows the active game system.
- Anchor: `openLook` ~14488, `lookPrefs` ~2664, `LOOK_SETS` ~2895, `applyAccent`, `setLook`.

### Accessibility
- What: dialog "Accessibility" (hint "These settings are for you only, on this device."), stored `tt.a11y`, defaults `{motion:'system', nofx:false, contrast:false, toasts:'normal', speak:true}`.
- Where (options): Motion (`Like my computer` / `Less motion` / `Full motion`; sets `html.rm`; "Less motion" keeps dice from tumbling and cuts slides, fades, screen effects); `Hide screen effects on my screen` (nofx; rain, fire, haze, glitch, blur stay off for you only); `Stronger contrast` (`html.hc`: darker hints and labels, outlines, thicker focus rings); `A font for dyslexia` (switches Look font to Dyslexia-friendly; off returns to the set used before, `tt.fontsBefore`, else Easy reading); Chat pop-ups (`Normal` / `Longer` (twice as long) / `Until clicked`); `Read out new messages and rolls` (log `aria-live` polite or off). Below: help text (keyboard, phone, screen reader, seeing and hearing, running an accessible table). Buttons `Keys and Help`, `Close`.
- Who: everyone, per device.
- Anchor: `openA11y` ~14560, `A11Y`/`applyA11y`/`setA11y` ~6543.

## Board tools, tokens, shapes

### Tool rail
- What: three grouped buttons (click picks the group's last tool, second click or right-click opens a flyout; tooltip "<Group>: <tool>. Click again for more."). Last tool per group in `tt.lastTools`. Page always starts on Select.
- Where: Select and move: `Select and move` (V), `Pan` (H); select modes `Click` ("Click to select, drag empty board to pan"), `Rectangle`, `Lasso` ("Drag a rectangle/lasso to select"; `tt.selMode`); checkbox `Follow whoever has the turn`. Draw: Pen (P), Line (L), Arrow (A), Rectangle (R), Ellipse (O), Text (T), Eraser (E); Brush: Pen, Marker, Pencil, Ink brush, Highlighter, Spray; Colour: ink (theme default) #ff6b5e, #5aa2ff, #4fd18b, #f5c044, #b58cff plus "Pick any ink colour"; Size slider 1-40 (default per `S.width`); Opacity 10-100 step 5 (stored min 0.1); toggles `Pen pressure from a graphics tablet` (default on) and `Fill shapes` (default off). Style persisted in `tt.style`. Measure: `Measure a line` (M), `Measure a cone (scroll to change its angle)` (C, angle 10-180 step 5, `tt.coneAngle`), `Measure a circle` (B), `Clear the measurement`; "Tokens inside light up for everyone." Then the token button (your character, drag or click to place), `Undo (Ctrl+Z)`, zoom `+` / percent (reset to 100%) / `−`, `Export the board as an image` (png or jpeg, cropped to drawings, max 8000 px, `critter-<code>.png|jpg`; empty board: "The board is empty. Draw something first."), `Clear the board…` and `Scenes…` (host only, hidden for others).
- Who: draw tools need a seat (spectators can only pan); select moves only what you may touch (`mayTouch`: GM everything; players own tokens (owner of sheet or `pu`), own drawings, own cards; never walls, lights, notes).
- Systems: all.
- Phone-tablet: rail lives in the burger menu "On the board".
- Anchor: `TOOLS` ~6228, `TOOL_GROUPS`, `buildTools` ~6290, `styleNow`, `exportImage`.

### Shapes and limits
- What: valid shape types and limits (`validShape`): pen (2 to 4000 points; paths over about 3950 points split into several strokes), line, arrow, rect, ellipse, token (radius 6-200, default half a square), text (size 3-399; default 14 + width x 2.5; max 2000 chars; Enter commits, Shift+Enter newline, Esc cancels), card (scale 1-6), note (pinned handout), wall, light (radius up to 60). Line width 0-40. There is no image shape, rotate, or lock on drawings or tokens in the UI; scale only for cards (drag handle) and aura/elevation for tokens.
- Shift while dragging a rectangle or ellipse makes it square; Shift on a line or arrow snaps to 45 degrees.
- GM layer: DM tools checkbox (`tt.gmLayer`; toast "New drawings and tokens are only for you."); new shapes (not walls/lights) are saved with `gm:true`, drawn at 45 to 50% opacity for the GM and hidden from players. Token menu toggles it per token.
- Anchor: `validShape` ~5205, `putShape` ~3361, `reorder` ~3359, `gmLayer` ~17717.

### Token right-click menu
- What: right-click (or long-press 600 ms on touch, or the keyboard menu key, Shift+F10) on a token opens `#tokMenu` titled with the token name.
- Where (entries): `Open character sheet` / `Open NPC sheet` (if you can see it); `Roll initiative` ("Straight into the turn order"; during a fight, GM or owner); `Target` / `Stop targeting` ("Your next roll can be applied to this token"); group: `Select <group>`, `Roll group initiative`, `Ungroup` (GM); `Follow…` (players) or `Party follows …` (GM) ("Walk behind another token; the party follows in marching order"), with `Stop following`, list of tokens, marching order grip rows ("Drag to change the marching order, or use the arrow keys"; each row has "Stop <name> following"); `Conditions` (picker; saved on the sheet); `Aura or light` (kind Aura or Light, radius 0.5-30 squares step 0.5, colour, `Remove`); elevation row `Lower this token by one square` / `Raise this token by one square` (shows "Ground level" or an arrow with value); GM: `Hide from players` / `Show to players` ("Put it on the GM layer"); `Remove from the board` ("The sheet stays in the Library"). Someone else's token: "This token belongs to someone else."
- Who: sheet/target for anyone; the middle part for owner or GM; GM-only entries as marked.
- Systems: conditions list per system.
- Anchor: `openTokMenu` ~9973.

### Shape and board right-click menu
- What: right-click on a non-token, non-card shape (`boardMenuAt` ~5880): `Read it` (note), `Edit the text` (own text), `Copy into my notes` (drawings and text; not spectators), `Open the door` / `Close the door`, `Bring to the front`, `Turn into walls` (GM, drawings), `Delete` (own, undoable). Cards open `cardBoardMenu`. Menus support Up and Down arrows, Esc closes.
- Hit-test: `topHit(p, extra)` returns the topmost shape (reverse order of `S.order`); tolerance `6 / zoom` for select, `4 / zoom` for T-target and Alt+wheel. Players cannot pick what they may not touch; the pointer then pans.
- Other gestures: double-click opens a token's sheet, edits text, opens a door, reads a note (`boardOpenAt`); drag a token plans a path round walls and tokens and walks it, Alt drags freely; Shift-click adds to the selection (selects the whole group), Alt-click picks one out of a group; Alt+wheel raises or lowers tokens by one grid step; PageUp/PageDown the same for selected tokens; press and hold 600 ms pings (Shift as owner pulls everyone's view).
- Anchor: `boardMenuAt`, `topHit` ~5547, `boardOpenAt`.

## Keyboard shortcuts

### Keyboard shortcuts (table)
All verified in code. "typing" = ignored while a text field has focus.

| Key | Action | Scope | Anchor |
|---|---|---|---|
| Esc | Opens the Critter VTT menu (when nothing else is open); first clears selection, measure, popovers, and drops fog/grid/wall/light tool back to select | board, not typing | main keydown ~6197 |
| Esc | Closes top popover, then credits/export/guide/rolls/rules/image boxes | page | ~23980 |
| Esc | Closes an open context menu, token menu, dialogs (`.overlay` ov.onkeydown), tour, scene settings, cancels encounter ghost, closes the phone menu | dialogs | many |
| V H P L A R O T E M C B | Pick tool: select, pan, pen, line, arrow, rectangle, ellipse, text, eraser, measure line, measure cone, measure circle | board, not typing, no Ctrl/Alt | main keydown, `TOOLS` |
| T | Target the token under the pointer or the one selected (instead of the text tool when a token is selected or hovered; bound by a second handler) | desktop only, not on phone, not typing | ~10133 |
| Ctrl/Cmd + Z | Undo on the board | board, not typing | ~6199; also in the doodle dialog ~22323 |
| Ctrl/Cmd + S | Save the table (when local save is possible) | page | ~14351 |
| Space (hold) + drag | Pan | board | ~6207 |
| Delete / Backspace | Remove selected shapes | board, not typing; also the camp editor for the selected piece | ~6208, `campKeys` |
| PageUp / PageDown | Raise or lower selected tokens by one grid step | board | ~6201 |
| Alt + wheel | Raise or lower tokens under the pointer or selected | board | ~6121 |
| Wheel (cone tool) | Cone angle +/- 5 degrees, 10 to 180 | board | ~6129 |
| Ctrl/Cmd + wheel | Zoom the board | board | ~6119 |
| Shift + click | Add to selection | board | ~5955 |
| Alt + click | Pick one token from a group | board | ~5955 |
| Alt + drag token | Move freely instead of the planned path | board | ~5958 |
| Shift (while drawing) | Square for rect and ellipse; 45 degree snap for lines and arrows; with Shift in the wall builder keeps the wall straight | board | ~6000 |
| Shift + press and hold | Ping that makes everyone's view move (only the lobby owner's pull works) | board | ~5933 |
| Tab, then arrow keys | On a token in the token list: move one square (walls and tokens stop it; at most 1.6 squares of path) | accessibility token list | `kbMove` ~18601, 18628 |
| Enter or Space | On a token in the token list: open its sheet ("This token has no sheet.") | token list | ~18632 |
| Esc | In token list: leave it and clear selection | token list | ~18633 |
| Enter / Shift+Enter / Esc | Text tool box: commit / newline / cancel | text editor | ~6190 |
| Arrow keys, + / = , - / _ | Photo crop dialog: pan by 10 (40 with Shift), zoom 1.1x | crop dialog | ~3306 |
| Up / Down / Esc | Context menu items | context menus | ~3914 |
| Enter or Space | Open the chat when it is slid away; also open cards in list views | chat tab, `card` lists | ~4179, 5110 |
| ContextMenu key, Shift+F10 | Open the item's context menu | list cards | ~5110 |
| Enter / Backspace at start / Arrow Up and Down at edges / Esc | Notes editor: new note (continues lists, empty list item ends list), merge with previous, move to neighbour note, finish | notes | ~21996 |
| Esc | Clears the notes search | notes search | ~21799 |
| Enter, Esc | Rename session field | notes | ~21903 |
| Arrow Left / Right | Party window tabs; tour: next or previous step (while focus is in the tour card) | party window, tour | ~21523, ~14910 |
| Arrow keys, Delete/Backspace | Camp editor: move selected piece (0.2, Shift 1), delete it | camp, not typing | `campKeys` ~16352 |
| Arrow Up / Down on the grip | Marching order reorder | token menu | ~10051 |
| Esc | Leaves the Camp, dialogs with `esc` listeners | camp dialogs | ~16565 etc. |
| Enter | Roll the typed expression (e.g. `2d6+3`); Enter on a die adds it | roll box, dice buttons | `rollForm` ~4665 |
| (touch) | Back gesture, swipe | phones | see Phone layout |

Tooltips with keys: tool buttons `<label> (<KEY>)`; `Undo (Ctrl+Z)`; Critter VTT menu "(Esc)". The Help dialog (`openHelp`) lists: Esc, Ctrl + S, Ctrl + Z, Space + drag or right-drag, Ctrl + wheel, hold the mouse still (ping, Shift: everyone looks there), drag a token, Shift + click, Delete, double-click, Tab then arrow keys, and one line per tool key.

## Verification

- p1 finding 19 (wording mismatch "table rules" vs "at a table"): CONFIRMED. Start-screen backup error ~3762 says "Use Export everything in the table rules to make one."; the rules panel errors ~7581 and ~7613 say "Use Export everything at a table to make one."
- p1 finding 20 (non-host sees the Backup tab and buttons): CONFIRMED. `renderRulesForm` ~7715 hides only save, add crit/cond/band, system load and rules import for non-hosts; `tableExport`, `tableImport`, `tableRewind` stay visible (markup ~2465). `exportTable` returns silently when not host; `restoreTable` ~7620 does the same after a file is chosen and the confirmation row is shown.
- p1 finding 22 (restore replaces more than the confirmation lists): CONFIRMED. `restoreMsg` ~7616 names only rules, background, drawings, sheets, players and trackers; `restoreTable` ~7619-7708 also replaces cards/decks, scenes and backgrounds, campaign, fog, random tables, handouts, encounters, camps, turn order, notes and sessions.
- p3 co-owner Shift-ping: CONFIRMED. Hold sets `pull: e.shiftKey` (~5933); `doPing` ~18658 marks `c:1` and toasts "Everyone is looking here now." when `amGM()` (co-owners included), but `readPeerPings` ~18664 follows only when `p.by === S.owner`, so a co-owner's pull moves nobody's view while the co-owner is told it did.
- p3 kbMove 1.6-square limit: CONFIRMED. `kbMove` ~18601 refuses when `pathLen(path) > SQ * 1.6` with "<name> can't go there: something is in the way."
- p3 uvttParse ignoring the darkness flag: CONFIRMED. `uvttParse` ~17254 reads resolution, image, line_of_sight, objects_line_of_sight, windows, portals, lights; no use of `environment`, `baked_lighting` or `ambient_light` anywhere in the import; `importMap` ~17331 sets no dark flag.
- p3 sysApply crit failures: CONFIRMED. `sysApply` ~18298: dnd5e hit at 0 HP adds one failure (`d.ds_f` +1) though the note says "(a critical hit counts as two)"; pf2e adds 1 dying with note "(a critical hit adds another)" and never adds it. `applyTarget(shapeId, amount, kind, type)` has no crit parameter.

## Found while auditing

- Deck designer: no real sharing between players or other GMs except `.critterdeck` files; the table copy is frozen until `Update on table`, which resets every deck of that design.
- Handout limits differ between layers: legacy `sanitizeHandout` title 60 / text 4000 (~19875) vs new form title 80 / text 8000 vs pinned note text 6000 (a long handout is cut when pinned).
- Word import help says pictures are JPEG or PNG; `parseDocx` also takes gif/bmp/webp. Export embeds only JPEG/PNG note pictures, so WebP pictures are left out of the .docx silently.
- Word export/import, the deck backup path and Look fonts depend on internet (JSZip CDN, Google Fonts); the OpenDyslexic set falls back to Lexend when Fontsource fails to load.
- Trackers: only Fear and clocks exist; Fear tops out at 12 and there is no other per-system tracker window (hope, stress, hunger and so on live on sheets).
- Turn order: no delay, ready or hold action exists; reordering is manual (GM value edit, `↑` in spotlight mode, row click). Savage cards re-deal every round, discarding last round's cards; an NPC added in cards mode with an empty deck gets no card.
- `T` is both the Text tool key and the "target" key: the target handler (~10133) only runs when a token is selected or hovered, but the tool handler (~6213) also fires, so pressing T over a token both targets it and switches to the text tool.
- Esc on the board both clears selection and opens the Critter VTT menu only when nothing was busy; the `AGENTS.md` description of Esc as "opens the menu" is only true when idle.
- The Esc handler at ~23980 lists `creditsBox`, `exportBox`, `guideBox`, `rollsBox`, `rulesBox`, `imgBox` by id; any element missing would throw (they all exist in markup now).
- Co-owner Shift-ping misleads (see Verification); `restoreMsg` under-reports (see Verification); non-host Backup tab buttons do nothing silently.
- No rotate, lock or resize for tokens or drawings exists; token radius is fixed at half a square on placement (valid range 6-200 in `validShape`); the guide must not claim these.
- Token menu is built twice for conditions: the `Conditions` picker, aura and elevation controls appear only for owner or GM ("mine"), others see just sheet/target; the empty-menu line "This token belongs to someone else." appears only when nothing else was added.
- Help dialog says "Hold the mouse still: Ping a spot for everyone (Shift: everyone looks there)" but does not say Shift only works for the lobby owner.
- Phone: tool tiles take labels from tooltips split at ":" or "(" and cut to 22 characters (`mobPlace`), so long tooltips lose their text.
