Not OK to merge: 1 medium (round-2 B is only half fixed: a desktop quit can still hang with no time limit).

# Review t8b-decks round 3 (9fd5cc1 server.mjs, 160bb84 page, 172efe6 dev hooks, c0939da merge)

Line numbers are on t8b-decks. Page = `crittervtt/crittervtt.html`.

## Status of round-2 findings
- **A, medium, self-hosted save race: fixed.** `saveSoon` now serializes the map when its timer fires and chains the
  write on `saving.get(scope)`; `drop` waits while `saveT` or `saving` is set; `scopeData` awaits a running save before
  it reads the file. Answers to question 3 below.
- **B, medium, desktop quit hangs: half fixed. Still medium (see M1).** `dkFinishOrKeep` (:20464) stops waiting for the
  deck save after 5 s and keeps a draft in IndexedDB. But `quitWait()` has already switched off main.js's 5 s limit
  (main.js:90 only clears the timer, nothing re-arms it), so the rest of the quit flow now has no limit either.
- **Low #4, undecoded pictures in `deckRestore`: fixed.** `dkPicSafe` decodes every picture, refuses more than 8192 px
  and shrinks anything over 1024 px.
- **Low #7, `deckRestore` rewrote every pack: fixed.** `dkHave` is shared with `deckToTable`.
- **Low #10, orphan packs: fixed.** A failed `dkStore` deletes the packs it added, `dkSaveNew` drops a design the index
  can't list, and there are table and library sweeps (question 4).

## New findings
M1. **Medium (quit hangs, round-2 B continued)**, page :3468-3480. With unsaved deck edits the quit handler calls
   `quitWait()` and then `dkFinishOrKeep()` returns within 5 s. After that, if the GM owns a shared lobby,
   `closeMyLobby` → `dropLobby` → `hb.drop(code)` runs. With the socket down, that request sits in `outq` with
   `on: null` and never settles (homebase-client.js:94), so the window never closes. The updater's quiet close hangs
   the same way, because the quiet path skips the dialog but the deck path still called `quitWait`. This is the case B
   described: offline, a deck save fails, `ED.dirty` stays true, the GM quits. On main this path ends after 5 s because
   nothing calls `quitWait` unless the save dialog is shown.
   Fix, either of these:
   (a) don't call `quitWait` for the deck wait. Let main.js take a time (`quitWait(ms)` re-arms `t` to that time) and
       ask for about 12 s.
   (b) in the quit handler, race `closeMyLobby`/`localSave` against a timeout (about 8 s) whenever `quitWait` was
       called for decks.
   The same unlimited hang already exists on main after the Save dialog (Save, then offline `dropLobby`). Option (b)
   covers that too.

L1. Low, table sweep and clock skew (:20252). `dkOrphan` compares the writer's `ts` with the sweeper's own clock. Each
   pack `chg` from a co-owner's save fires `dkRebuild` → `dkSweepTable` on every GM client before the design row lists
   the new pack. If the writer's clock is more than 10 min behind, those packs get deleted mid-save and the design
   ends up pointing at missing pictures. This needs a co-owner with a badly set clock. Safer: age a pack by when this
   client first saw it unlisted (a local `Map` key → first-seen time) instead of by its `ts`.
L2. Low, repeat deletes (:20255). `dkSweepTable` runs on every decks snapshot and fires `put(k, null)` for each orphan
   again until the deletion comes back. These are a few extra writes while a table loads; a local "already sent" set
   would stop them.
L3. Low, server.mjs lobby delete (:255-259, unchanged in substance). The handler awaits `saving` and then `rm`. While it
   waits, a write from a player still connected can call `scopeData`, read the old file again (it still exists) and
   save it back afterwards, which brings back a deleted lobby's documents. This existed before the change (the old
   `await rm` had the same gap). Rare, and the lobby root is gone, so nobody can open it. Clean-up only.
L4. Low, `dkSaveNew` rollback (:20362). If `dkIndexSet` did land and only its answer failed, the index lists a design
   whose rows were just deleted ("That design couldn't be read" later). Acceptable.

## Question 3: server.mjs save serialization
- Deadlock: none. `saving` promises always settle (`.catch` then `.finally`). `scopeData` awaits only a save that is
  already running, and `drop` re-polls with `setTimeout` instead of awaiting, so nothing waits on itself.
- Leak: none. `.finally` removes the entry only if it is still the newest (`saving.get(scope) === p`), so a chained
  later save isn't dropped early, and the last one cleans up. `dropping` is cleared on every exit path.
- Writes during a save: not lost. The map stays cached while `saving` is set. A write during the disk write changes
  the cached map and arms a new timer, and that save serializes the newer map and chains after the running one, so the
  files land in order. The 800 ms debounce is unchanged.
- Drop vs. a running request: `writeOne` touches the map synchronously after `await scopeData` (`scopeSize` on a
  cached scope does no I/O), so no 2 s drop timer can fire between the read and the `data.set`.
- Lobby delete: waits correctly for the running save before `rm`. A save timer still pending is cleared before that,
  and a save that has already serialized writes and then gets removed. Only L3 remains.

## Question 4: the 10-minute sweep
- A save in progress on this client: protected. `dkStoring` blocks `dkSweepTable`, and every new or rewritten pack gets
  a fresh `ts`, so a save on another client stays protected for 10 min (L1 only applies with clock skew). Packs a
  design drops are deleted only after the design row stops listing them, so a sweep there removes nothing the design
  needs.
- Library (`dkSweepLib`, run on `dkOpen`): it checks only numbers up to `max(pk)+2` that the freshly loaded row doesn't
  list, and only packs older than 10 min. If the same GM's other device is saving that design, its new packs are
  fresh, so they stay. A design listed on another client is safe, because the sweep goes by the stored row, not by
  this client's index.
- Table: only `amGM()` sweeps, and only keys matching `x…-pN` whose design row is missing or doesn't list N. A design
  row that `cleanDesign` rejects (for example one written by a future version) would have its packs swept. That is
  acceptable today because no other version writes decks yet (t8b is unreleased).

## Question 5: dev hooks (172efe6)
Off unless opted in. `window.__decks` is set only when `CARDS_DEV` is true (:18993: `?cardsdev=1` or localStorage
`tt.cardsdev` = 1). The new hooks (`finishOrKeep`, `draft`, `shut`, `docs`, `sweep`) only call existing functions.

## Merge c0939da (restoreTable)
Resolved correctly. main's lines are kept: the comment block, the new toast text and `shapes` without the `keepCard`
filter. The t8b line `if (Array.isArray(o.decks) && (cardsBack || !Array.isArray(o.cards))) await deckRestore(o.decks);`
sits after the cards block and before `keepCard`, as round 2 recommended. The `cleanPile` merge (custom designs,
`order` 200, `by` 80) looks right as well.
