Not OK to merge: 1 medium finding (restore vs. the new shapes-triggered heal).

# t8a cards engine, round 2: review of `git diff fda8931 e396928`

Line numbers are `crittervtt/crittervtt.html` at e396928.

## Round-1 findings

| # | Status |
|---|---|
| 1 undo resurrects a card now in a pile | Fixed (5554-5564: `set`/`sets` skipped when the shape is gone or the card is in a pile; `del` skipped when in a pile). Any leftover race is caught by the shapes-triggered heal. |
| 2 owner write resurrects a removed card | Fixed: `csig` (3566-3567) runs `cardsHeal()` when the set of board cards changes, and heal is gated to the writer. |
| 3 ghost gone at 5 s, card hidden, false toast | Fixed: the 5 s timer and the toast are gone; the ghost and the hide stay until settle, and gmWaitShow says "Waiting for the GM…". |
| 4 "You left the table" cause | Not addressed (it needed a repro; still low). |
| 5 players search a free deck | Fixed (18780), but see finding 3. |
| 6 per-click `k`, `.finally` clears another call's hide | Fixed: `k` removed, and `cardsMove` refuses a card already in `CT.hide`. See finding 4. |
| 7 restore bypasses the writer | Fixed by routing through `askGM('cards',{op:'restore'})`, but this adds finding 1. |
| 8 tray width, `.cunder` colours, dead `heldBy` | Fixed (`--shadow-1` exists; `--card-paper` is scoped to `.ctray`). |

## New findings

1. **Medium (7452-7500 with 3566 and 18912-18926): the restore can delete restored board cards.** `restoreTable` puts the backup's board first (`putShape` for every shape), then awaits sheets and players, then `await askGM('cards',{op:'restore'})`. The writer's shapes snapshot now fires `cardsHeal()`. Any backup board card that sits in a *current* hand, deck or discard counts as a dupe, and heal removes it after 3 s if the pile restore hasn't landed yet. That happens when the restoring host isn't the writer (co-owner, second tab), when the writer is in its 1 s pause, during a retry or the 5 s wait, or always when the askGM fails ("Not connected", refused). The card is then nowhere: the deck is short one card for good, and the restore is half-applied. Before this commit, heal ran only on pile changes, and the piles were written right after the board. **Fix:** restore the piles *before* the board (or send board cards inside the same `restore` op so the writer does both), or have the writer hold heal (e.g., `healHold = Date.now() + 60e3`) from the start of `restoreTable` until the restore settles.

2. **Low (18929): CARDS_DEV is on in production builds that have no version.** `!window.CRITTER_VERSION` is true for the claude.ai artifact, which is a published production copy (build.mjs line 20 says the artifact has no version), and for anyone self-hosting `homebase-server` on `localhost`. These users get `window.__cards` (now with `put`/`undo`/`to`) and "Cards check (dev): …" toasts. A non-writer client can briefly see a card in two places, because the 3 s heal is longer than the check's 1.5 s, so the toasts show up on exactly the races heal repairs. Casual security makes the handle harmless, but the toasts are user-visible noise. **Fix:** gate on an explicit opt-in (`lsGet('tt.dev')` or `?dev=1`) instead of "no version / localhost".

3. **Low (18780 with 18900, 19088): a player can't undo their own "Under the deck" put-back.** The put-back pushes an undo whose inverse moves the card out of the deck. The new top-only check refuses it once the card sits at the bottom (or anywhere after `at:'shuffle'`), with the toast "Only the GM searches a deck." This also hits the top case if someone drew or put back on top in the meantime. **Fix:** for non-hosts, push no undo for `bottom`/`shuffle` put-backs (or let the inverse fail with "The card is in the deck now").

4. **Low (18237): a second intentional draw while the first is in flight is dropped silently.** Without `k`, two "Draw a card" requests from the same deck have the same `GMQ.live` key. The second is refused with `{ok:false,msg:''}`, so no toast. This is fine for a double click. During a slow writer (the 1 s handover pause, the 5 s wait, an absent GM), though, a player who reopens the menu and draws again gets nothing and no word. Retries are fine: `q` is made once per askGM and re-sent unchanged. **Fix:** in `cardsAsk`, toast "Still working on your last draw." when askGM returns the double-click refusal (e.g., return `{ok:false,msg:'',dup:1}`).

5. **Low (18912-18926): heal can starve on a busy card table.** Every call clears `healT`, and the timer gives up without rescheduling if `CPEND.size` is non-zero at 3 s. With pile or board-card changes more often than every 3 s (dealing, a card game in full swing), a dupe can stay until things go quiet. **Fix:** don't restart a pending timer (`if (healT) return` after the first schedule), and reschedule instead of returning when `CPEND.size`.

6. **Low/Info (3566): cost of the shapes trigger.** No extra writes: deletes happen only for real dupes, on the writer only, and deletes are idempotent. If two tabs both think they are the writer during a handover, they pick the same victim (ts, then id, a deterministic tie-break). The `csig` work (filter plus sort over up to 1000 shapes, twice) runs on *every* client for *every* shapes snapshot, including token drags at ~8/s. That is cheap, but it only matters to the writer. **Fix:** compute `csig` only when `cardsWriterHere() || CARDS_DEV`.

7. **Info (18916-18921): the "same card twice on the board" branch is nearly dead.** Board cards use the deterministic id `cd_<deck>_<card>` (18593), so two shapes for one card need a non-standard id (e.g., a copy or paste of a card shape, or a crafted write). That is harmless. Make sure copy/paste/duplicate doesn't clone `t:'card'` shapes; otherwise heal silently deletes the original or the copy 3 s later.

8. **OK (checked): the CPEND delete-timestamp change (18620-18648).** The shim applies writes locally and notifies at once (homebase-client.js 160). Both hubs broadcast `chg` before `ack` (server.mjs 318 vs 212; worker.js 403 vs 416), so `held` reflects the echo by the time `.finally` runs. A pending delete keeps `c.ts` = the removed pile's ts, and a stale snapshot of that pile is held, not applied. `held = null` is set from the local snapshot and from the echo. A newer foreign write (`d.ts > c.ts`) wins and clears `del`. Write-then-delete and delete-then-write sequences settle correctly. A remaining edge (pre-existing pattern, as with shapes): a delete the server *refuses* still drops the pile locally until the next snapshot.
