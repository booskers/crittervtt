Not OK to merge: 2 medium (1 new in the self-hosted Homebase, 1 new in the quit flow).

# Review t8b-decks round 2 (git diff b929ba5 t8b-decks: 2a7b7a7 homebase, c4c452f page)

Line numbers are on t8b-decks. Page = `crittervtt/crittervtt.html`.

## Merge with main
`git merge-tree --write-tree main t8b-decks`: `worker.js` and `server.mjs` merge cleanly (homebase-maxmsg and the
cold-scope change do not overlap, and the merged files still have `cold`/`docGet`/`coolSoon`). One conflict in the
page, `restoreTable` (~:7493 of the merged file): main's t8a-lows comment ("no clear yes ... the writer's heal takes
off each one") against t8b's `if (Array.isArray(o.decks) && (cardsBack || ...)) await deckRestore(o.decks);`.
Resolve by keeping both: main's comment block and the t8b deck line. Nothing else conflicts.

## Backend: releasing idle `u` scopes
- Cloudflare (`worker.js`): fine. `cold()` is true only for a `u` scope with no subscribers and no cached map;
  `get` reads one row, `write` reads one row (the old doc) and writes one, so the library no longer stays in the
  DO's memory and no message re-reads a whole scope. Everything is synchronous inside `writeOne`/`docGet`, so no
  subscriber or write can interleave with a cold read. `sub` still loads the scope whole and `unsubscribe` drops
  it as before. Permission checks (`mayWrite`/`mayRead`) run before the cold path. No quota is skipped (`u` had
  none). `chg` goes to subscribers only (none when cold). No protocol message changed. After hibernation `subs`
  is rebuilt from attachments, so subscribed scopes are never treated as cold. The page only does doc `get`/`set`
  on `data/users/...` (no `onSnapshot`/collection `get`, which would subscribe), so the library stays cold.
- PACK_MAX now counts each document as escaped JSON: fixes finding 9.
- Self-hosted (`server.mjs`): see new finding A.

## Status of round-1 findings
1. High, library in DO memory: **fixed** on Cloudflare (cold reads) plus a 24 MB library cap in the page
   (`DECK_LIB_MAX`, `dkFits`). Self-hosted fix has the race in A. Old designs have no `pb` in the index, so they
   count 0 toward the cap until re-saved (low).
2. Medium, save lost on close: **fixed**. `dkFlush` saves a `structuredClone`, edits during a save re-arm the
   timer, `dkClose` waits (`dkFinish`), the window's X flushes. But see new finding B for the quit path.
3. Medium, designs replaced when the cards restore fails: **fixed** (decks restore only when `cardsBack` or the
   backup has no cards).
4. Medium, undecoded pictures: **fixed for `.critterdeck` import** (every picture decoded, 8192 px limit,
   re-encoded to 400 px). **Not fixed in `deckRestore`** (:20263): table-backup pictures up to 300 KB still pass
   `dkUrlOk` without a decode. Low now: it needs the GM to restore a crafted table file.
5. Medium, no picture budget: **fixed** (8 MB per design, 16 MB per table in `deckToTable` and `deckRestore`,
   24 MB library).
6. Low, rev cache key: **fixed** (`rev.ts.size`).
7. Low, all packs rewritten: **fixed in `deckToTable`** (real packs from `DKDOCS`); `deckRestore` still uses the
   `{ gone: '' }` map (low, unchanged).
8. Low, oversized messages: **fixed** (`DECK_PACK` 500 KB; main's batch splitting covers the rest after merge).
9. Low, PACK_MAX: **fixed**.
10. Low, orphans: **partly** (restore now toasts failures; no sweep of orphan packs).
11. Low, solo wipe: **fixed** (gen bump, clear, reload).
12. Low, huge files: **fixed** (30 MB).
13. Low, CSV delimiter: **fixed**.
14. Low, touch targets: **fixed**.
15. Low, folder button on phones: **fixed**.
16. Low, AA of the title band: **fixed**.

## New findings
A. **Medium (self-hosted data loss)**: `server.mjs` :43-50 `saveSoon` with :330 `dropSoon` / :336 `coolSoon`.
   `saveSoon` deletes `saveT` *before* `await writeFile(tmp) ... rename`, so `drop` can evict the scope while a
   save is still on its way to disk. The next `get`/`write` then reloads the file, gets the previous version
   (the rename hasn't happened), caches it, and the following save writes that stale map back: the last save's
   documents (design rows, picture packs) are lost or the design points at missing packs. This existed for
   `unsubscribe`, but now every `u` access cycles the cache every 2 s, and a multi-MB library file widens the
   write window. Fix: keep a per-scope "saving" promise until the rename finishes, make `drop` wait for it, and
   have `scopeData` await it before reading the file. (Also: with a 24 MB library, every access after 2 s idle
   re-reads and parses the whole file; CPU only, fine for self-hosted.)
B. **Medium (desktop quit can hang)**: page :3469 with `dkFinish` :20420. On quit with unsaved deck edits the page
   calls `quitWait()` (which clears main.js's 5 s limit) and then `dkFinish()` → `dkFlush` → `dkStore` → Homebase
   `request`. When the socket is down, `request` (homebase-client.js:94) queues with `on: null` and is never
   rejected, so `dkFinish` never returns and the app window never closes (the update installer's quiet close
   hangs too). Fix: race `dkFinish()` against a timeout (for example 10 s), or skip it when not connected, before
   `quitWait`; say "Deck changes not saved" in the quit dialog if it timed out.
C. Low: `beforeunload` (:20424) calls `dkFlush()` and prompts; fine in a browser. In Electron the view is closed
   with `webContents.close()` (no beforeunload), so it doesn't block the window. No change needed.
