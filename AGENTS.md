# Critter VTT — worker briefing

Read this before doing any Critter work in this folder. It maps the project, its conventions and its traps.
Deeper docs: root `README.md` (overview + rename policy), `crittervtt-desktop/README.md` (setup, Homebase protocol,
building, releases, Android, Critter Sounds), `crittervtt/PLAN.md` (the active feature plan),
`critter-design/README.md` (the shared design system), `CHANGELOG.md` (release history).

This folder also holds unrelated projects (Drafter, Godot, qvid, Sounder, big-home, big-solitaire, bunte-steine).
This file is about Critter only: `crittervtt/`, `crittervtt-desktop/` (except `music/`, see below), `critter-design/`, `docs/`.

## What Critter VTT is

A free virtual tabletop: battle map (tokens, drawing, fog, walls, lights), physics dice, character sheets for
**11 game systems**, SRD compendium, notes/handouts, chat, turn order, campaigns, autosaves + Rewind, live music.
It ships as:

- a **single-file web app** — `crittervtt/crittervtt.html` (~17,800 lines: all CSS + JS inline). Also published as a claude.ai artifact.
- a **Windows Electron app** (`crittervtt-desktop/app/`, v1.4.0).
- an **Android player app** (`crittervtt-desktop/android/`, WebView shell, join-only).
- served by **Homebase**, the multiplayer backend, in two interchangeable implementations:
  Cloudflare Worker (`homebase-cloudflare/`) and self-hosted Node (`homebase-server/`).

Sibling products: **Critter Sounds** (music app — its own repo, nested at `crittervtt-desktop/music/`),
**Critter Notes** (own private repo, `critter-notes/`), **critter-design/** (shared design system, draft 3).

Public addresses: `live.crittervtt.com` (app + Homebase), `booskers.github.io/crittervtt` (website, from `docs/`),
`critter.poly-chrome.cc` (old address, kept for migration). GitHub: `booskers/crittervtt` (this repo), `booskers/critter-sounds`.

## Repository layout

| Path | What it is | Key files |
|---|---|---|
| `crittervtt/` | The app itself | `crittervtt.html` (everything), `srd/` (compendium JSON: dnd5e, pf2e, daggerheart, blades, fate; `index.json` holds license credits), `PLAN.md` (active plan), `prototypes/camp/` (superseded prototype) |
| `crittervtt-desktop/app/` | Electron Windows app | `main.js`, `build.mjs` (wraps the HTML into `www/`), `shim/homebase-client.js` (bundled to `www/homebase.js`), `titlebar.html` + preloads (frameless window, own title bar), `updater.js`/`update.html`, `installer/` (custom C# "Critter Setup" + `pack.mjs`), `sw.js` (offline), `move.js` (old-domain data migration), `music-link.html`, `homebase.config.json` |
| `crittervtt-desktop/homebase-cloudflare/` | Default backend: Worker + **one** SQLite Durable Object, free plan | `src/worker.js`, `src/ddb.js` (D&D Beyond import proxy), `wrangler.toml` (Worker name `critboard-homebase`, serves `../app/www`), `setup-homebase.cmd`, `setup.mjs` |
| `crittervtt-desktop/homebase-server/` | Self-hosted backend, same protocol | `server.mjs`, `ddb.mjs`, `examples/protocol-test.mjs` (the protocol test suite), `examples/music-remote.mjs` (reference external client) |
| `crittervtt-desktop/android/` | Player Android app, **no Gradle** | `build.py` (drives aapt2/javac/d8/apksigner; needs Java 17 + SDK 35), `AndroidManifest.xml` (versionCode/versionName), `src/app/critboard/player/` |
| `crittervtt-desktop/music/` | **Critter Sounds — separate git repo**, gitignored by parent, v1.4.1 | `src/app.js`, `src/scape.js` (soundscape engine), `bots/` (Discord/Fluxer), `shared/` (MUSICFX + Homebase client copied from Critter at build), `web-worker/` (sounds.crittervtt.com), own `android/`, own CHANGELOG and releases |
| `critter-design/` | Shared design system | `tokens.css`, `components.css`, `icons.js`, `fonts.js`, `check/allcheck.mjs` + `bleedcheck.mjs` (AA contrast checkers), `index.html` specimen; README has per-app adoption notes |
| `docs/` | GitHub Pages website | `index.html`, `site.css`, `img/` |
| root | | `README.md`, `CHANGELOG.md`, `LICENSE` (MIT), `.claude/launch.json` (dev servers) |

## Architecture & data flow

- **One source of truth: `crittervtt/crittervtt.html`.** `app/build.mjs` wraps it with a head (charset, viewport,
  icons, manifests, iOS launch screens, `move.js`, `window.HOMEBASE_CONFIG`, `window.CRITTER_VERSION`, bundled
  `homebase.js`) → `app/www/index.html`, copies `srd/`, stamps `sw.js` with the version. The Worker serves `www/`;
  Electron loads it; Android loads the live site. **Never hand-edit `app/www/` — it is build output (gitignored).**
- **Homebase protocol** (identical in `worker.js` and `server.mjs`): WebSocket `/ws`;
  `hello {uid, key, caps}` → `sub {scope}` (snap/chg pushes) → `get` / `write` (batched with `each: true`, per-op `errs`)
  → `join` / `emit` / `presence` rooms; `saves` / `savenow` / `restore` for autosaves.
  Scopes: `g` (profiles), `L<CODE>` (lobby), `u<uid>` (private). Documents live at paths like
  `lobbies/<CODE>/state/music`, `lobbies/<CODE>/shapes/<id>`. Full protocol: `crittervtt-desktop/README.md` § "Connecting your own app".
- **Permissions:** anyone with a lobby code can write lobby docs; players may only write their own profile/private data;
  lobby owner + co-owners control roles, autosaves and DDB import (`POST /ddb`: CobaltSession cookie → 4-minute token,
  never logged, never stored).
- **Free Cloudflare plan is a hard design constraint:** one Durable Object for all tables, hibernating WebSockets
  (Cloudflare answers `{"t":"ping"}` itself), presence deltas (`pres` cap), batched writes, autosaves as "pack" rows,
  cursors ~8/s only when someone else is present. `/stats` shows hourly usage. Think about row writes and message
  volume before adding any backend traffic.
- **Autosaves:** server-side at most every 10 min while the table changes + session start/end; keep 12 newest,
  1 per day for a week, 20 newest named. GM-side local saves folder separately (desktop: any folder; browser:
  File System Access or IndexedDB). Rewind saves the current table first so it can be undone.
- **Music:** Critter Sounds streams WebRTC Opus to players. Effects code lives **only** in the `MUSICFX` block of
  `crittervtt.html`; music's build copies it into `shared/musicfx.js` — change effects in Critter, nowhere else.
  Signaling: the `MUSICLIVE` block. Music Link (`<Homebase>/music`) is the code-only remote.

## Finding things in `crittervtt.html`

Line numbers drift; grep for the symbol. Approximate positions at v1.4.0:

| Area | Anchor | ~Line |
|---|---|---|
| Design-system CSS block | `the Critter design system` | 1721 |
| All 11 systems' roll rules | `const SYSTEMS` | 2584 |
| Board shapes | `function putShape` | 3068 |
| Chat / roll cards | `function renderEntryCore` | 3721 |
| Store: lobby DB vs solo browser | `store: lobby database` / `function persistEnt` | 7517 |
| Sheet builders (read/write `CUR`) | `builders: small pieces` | 7636 |
| Gear onto sheets | `function applyGear` / `function dropOnSheet` | 8172 / 9242 |
| Per-system sheet layouts | `D&D 5e (SRD 5.1)` … `any other game` | 10506–11102 |
| Shared lobby state | `function stateWrite` | 12040 |
| Group initiative | `function groupInitiative` | 12186 |
| DM toolkit | `DM toolkit` | 12665 |
| Scene transitions / walls & lights | `the transition itself` / `walls and lights` | 12878 / 14500 |
| First start / walkthrough | `the first start` / `the walkthrough` | 13865 / 14008 |
| Music blocks | `MUSICLIVE START` / `MUSICFX START` … `END` | 15543–15829 |
| Notes / handouts | `the Notes window` / `the GM's handouts` | 16139 / 17114 |
| Turn order | `function advanceTurn` | 17371 |
| Phone dice panel / boot | `phones: the dice panel` / `boot();` | 17665 / 17777 |

The 11 systems: generic (Plain dice), dnd5e, pf2e, coc (CoC 7e), daggerheart, pbta, blades, v5 (Vampire),
shadowrun, savage (Savage Worlds), fate. SRD data exists for 5 of them (dnd5e, pf2e, daggerheart, blades, fate).

## Build, run, test

Dev servers are preconfigured in `.claude/launch.json`: artifact `:8765`, built www `:8770`, website `:8790`,
local Homebase `:8787`, notes-web `:8795`.

```bash
cd crittervtt-desktop/app
npm install
npm start                 # build www + run Electron
npm run dist              # installer: dist/Critter-Setup.exe + .blockmap + latest.yml
CB_DEV_URL=http://localhost:8787/ npx electron .   # iterate on the page without rebuilding www

cd ../homebase-server
node server.mjs --port 8787 --data <scratch folder>   # local Homebase (serves app/www; --www to point elsewhere)

cd ../homebase-cloudflare
npx wrangler dev          # local Cloudflare Homebase at :8787
npm run deploy            # rebuild www + publish the live site (does NOT build the installer)

# Protocol tests, against a running hub (Cloudflare or self-hosted):
node homebase-server/examples/protocol-test.mjs http://localhost:8787   # NOSTATS=1 for the self-hosted server

cd ../android && python build.py   # → dist/Critter-VTT-Player.apk + critter-player.json
```

**Verification habit (from PLAN.md):** targeted checks on the local Homebase at desktop size **and 375×812 (phone)** —
e.g. via the browser tools / CDP — not full UI sweeps. For backend changes run `protocol-test.mjs`.
For design changes, the contrast checkers in `critter-design/check/` are the reference.

**Known gap:** PLAN.md says "plus `npm test`", but **no `npm test` script exists** in any package.json here.
The real test asset is `protocol-test.mjs`. If a task demands `npm test`, ask — don't invent one silently.

## Release routine (only when the task asks for a release)

1. Bump `app/package.json` version; add a `CHANGELOG.md` entry — **the five most important changes first**
   (the updater popup shows five).
2. `npm run dist` in `app/`; attach `Critter-Setup.exe`, its `.blockmap` and `latest.yml` to the GitHub release.
3. Attach `Critter-VTT-Player.apk` **and** `critter-player.json` to every release (the Android updater reads them).
   Raise `versionCode`/`versionName` in `AndroidManifest.xml` only when the Android shell itself changes.
4. `npm run deploy` in `homebase-cloudflare` for the live site; republish the claude.ai artifact; push.
5. Critter Sounds releases happen in **its own repo** (`music/`), with its own CHANGELOG and artifacts.

Testing hooks: `UPDATE_TEST_FEED`, `UPDATE_TEST_VERSION`, `SETUP_TEST=1 node installer/pack.mjs`,
`HOMEBASE_SERVER=<url> node build.mjs`, `CB_DEV_URL`. Android signing key: `%USERPROFILE%\.critter\` — never commit it.

## Current work

`crittervtt/PLAN.md` (decided 2026-12-05) is the active plan: seven table features + the Camp, all unchecked.
Build order **2 → 1 → 3 → 4 → 5 → 6 → 7 → camp**:

2. Targets & applying damage (per-system HP/temp HP/death/dying/thresholds, resistances, concentration, 10 s undo)
1. Condition durations & turn reminders (hook `advanceTurn`)
3. Elevation (`shape.elev`, lifted tokens, shadows)
4. Follow the leader (marching order, path replay)
5. Universal VTT map import (`.dd2vtt` / `.uvtt` / `.df2vtt`)
6. Encounter builder (5e / PF2e / Daggerheart budgets, ghost-cluster placement)
7. Shops, party purse, loot split (per-system currency)
Camp: side-on paper-stage diorama in three.js (rebuild `prototypes/camp/` first), sets / DoF / lighting / tint,
character cut-outs, camp scenes, sync via per-person lobby docs.

Plan rules: nearly everything goes in `crittervtt.html`; shared state through the existing lobby docs
(`stateWrite`, `putShape`, `persistEnt`) — **no Homebase protocol changes**. Features 1, 3, 4, 5, 7 work for all
11 systems; 2 for systems with health; 6 for three systems. Work one item at a time; tick it off when built **and** checked.

## Worker setup (OpenCode)

- `opencode.jsonc` (repo root) pins the workhorse model `opencode-go/deepseek-v4-pro` and cheap models for
  `explore`/`general`/`verifier`. The `checker` and `reviewer` subagents live in `.opencode/agents/`.
  For T2 (targets/damage) and T8a (cards engine) and T9 (camp), switch the session model to `opencode-go/glm-5.4` first.
- Feature briefs: `tasks/README.md` — one **fresh session per brief**, order t2 → t1 → t3 → t4 → t5 → t6 → t7 → t8a → t8b → t8c (cards) → t9 (camp).
  Prompt: "Implement tasks/tN-….md. Read AGENTS.md first." The worker calls `checker` for the done-criteria
  and `reviewer` for risky diffs; fixes go back to the same worker session.
- Unused MCP servers (solidcraft, netlify, shadcn, daytona) are disabled **folder-wide** in `opencode.jsonc`.
  A sibling project that needs one re-enables it in its own closer config.

## Traps & conventions

1. **Rename policy — do not "fix" legacy names.** Critboard → Critter VTT, but these stay on purpose:
   app ids `app.critboard.desktop` / `.music` / `.notes`, Android `app.critboard.player`, `app://critboard/`,
   `critboard-player:` password-hash prefix, the `critboard-music` database, Worker name `critboard-homebase`,
   old export keys (`"critboard": "table-export"`) and old `Critboard` data folders. Changing them breaks
   existing installs, saves and tables. `window.CRITTER_DESKTOP` is current; `CRITBOARD_DESKTOP` still works.
2. **Single-file discipline:** the page has no build step; keep its comment-block organization.
   `MUSICFX` is the only home of music effects code (Sounds copies it at build).
3. **Nested separate repos:** `music/` (critter-sounds) and `critter-notes/` are gitignored by the parent.
   Changes there are committed and released in their own repos — never from the root repo.
4. **Build output & data are gitignored, never hand-edited:** `app/www/`, `dist/`, `node_modules/`,
   `.wrangler/`, `android/build/`, `homebase-data/`.
5. **Design system:** follow `critter-design/README.md` — elevation not outlines, every button has an icon
   (icon-only ⇒ tooltip + `aria-label`), AA contrast for any picked accent, `prefers-reduced-motion` respected,
   phone/tablet layouts (375×812 is the plan's phone test size; touch targets ≥ 44 px on tablets).
6. **Security model is intentionally casual** (lobby code = access). Don't invent auth. Never log or store
   D&D Beyond cookies. The music remote key is not strong security.
7. **Stale worktree:** `.claude/worktrees/pensive-bell-32890b` still has pre-rename `critboard/` folders — ignore it.
8. **Commits:** atomic, conventional messages (`feat:`, `fix:`, `chore:`, `docs:`). Never commit keys, tokens,
   signing material or `.env`. Deploy/publish only when the task asks.
9. **"The release routine"** referenced by PLAN.md is not a repo document — the in-repo equivalent is
   `crittervtt-desktop/README.md` § Building and testing / Updates / Android, summarized above.
