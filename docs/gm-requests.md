# GM requests (`gmHandles` / `askGM`)

Shared infrastructure in `crittervtt/crittervtt.html` (block "asking the GM"). Used by the shop and the party purse
(buy, sell, undo, claim, loot, the GM's stock and purse edits); card piles (t8a) will use it the same way.

Some lobby docs (the stock, the purse, later a card pile) are changed by several people at once. Homebase has no
transactions and no compare-and-set, only last-write-wins per doc. So these docs have **one writer**: every client asks
it over the lobby room, it checks, writes and answers.

```js
gmHandles(kind, (data, from, q) => ({ ok, msg, w }))   // on every client; w = the handler's write promises
askGM(kind, data, ent) → Promise<{ ok, msg }>           // settles only on a final answer (or the give-up)
```

A handler runs synchronously on the writer's local copies and returns its writes. `from` is `{ uid, who, host }`.
`q` is the request id; a handler may use it as a tag (the buy's item tag and the chat line id are `q`).

## 1. Who writes (the election)

Every client works out the writer, `gmPeer()`, from the room's peer list. The same inputs give the same answer:

- **Candidates:** peers of the lobby owner or a co-owner that are table tabs: presence `gmq`. A tab always counts
  itself. A peer of a host whose presence is still empty and that appeared less than 3 s ago also counts: that is a
  table tab whose presence hasn't arrived yet (closes the "two tabs of the same owner" window). Music Link and other
  apps on the same account have no `gmq`, so they drop out once their presence is in.
- **Order:** visible tabs (presence `vis: 1`) before hidden ones, then the owner before co-owners, then the lowest uid,
  then the lowest peer id. A table tab sends `vis` on every visibility change, so a phone put to sleep usually stops
  being the writer for everyone at once.
- **Skip (fallback for a tab that froze before it could say so):** an asker that sent the same request three times to
  the same writer without a word back skips that peer. The skip lasts until that peer shows life (its presence changes)
  or leaves the room; it does not expire on a timer. Askers send their skip list with each request; the receiving tab
  uses it together with its own.

**Invariant:** a tab runs a request only if, by its own reckoning with the asker's skip list, it is the writer. Anyone
else answers "retry" and the asker asks again (500 ms) whoever it sees as writer then. Clients can disagree only while
a peer-list or presence change is on its way (about one round trip), or while one asker skips a peer another doesn't.
In both cases the stale-data rule (3) and the dedupe (2) keep a second writer from doing harm except in a race of a
few milliseconds; see 4 for the handover pause that closes the common case.

In solo play the page is its own writer. In a lobby nobody runs a request outside this election, the owner included:
with no peer list yet, the request waits (retry loop) instead of running locally.

## 2. Request id, done-list, dedupe

- One id `q` per user action. Re-sent unchanged every 4 s until a final answer.
- The writer keeps the ids it applied or cancelled in `state/gmdone` (newest 50, `[q, status, msg ≤ 60]`), written in
  the same batch as the handler's writes. A chat line whose id is `q` also counts as done.
- Before running, the writer answers an id found there with its first result. An id still running answers "busy" (the
  asker does not count that as silence). Requests run one at a time, each after the previous one's writes are
  acknowledged.

## 3. The stale-data rule (one rule)

**Every request the writer handles starts with a sync round trip to Homebase, then the dedupe check, then the handler.**

The sync is an `emit` to no peer (`to` set to an id nobody has). Homebase answers it in order on the same socket, after
every change it took before it, and the page applies those changes before the answer arrives. So after the sync, the
writer's copies of the sheets, the stock, the purse, `gmdone` and the chat are at least as new as the server's at the
moment the request reached it. That covers:

- a tab that wakes up and handles asks queued before it slept: it sees the other writer's `gmdone` entry and answers
  "already done" instead of buying twice, and it works on current sheets, never on its pre-sleep copy;
- a new writer after a handover, without a separate "fresh" or "ready" flag;
- the asker's own sheet edit: the asker waits until its save is acknowledged before it asks, so the save is in.

As a guard, a request about a sheet carries the sheet's `ts`; a writer whose copy is still older after the sync
answers "retry". No answer to the sync within 5 s (or a dropped connection) also answers "retry".

`db.doc(p).get()` is **not** a fresh read: the client answers it from its local copy for a subscribed scope.

## 4. Wake, skip, handover

- **Handover:** a tab that became the writer less than 1 s ago answers "retry", so the writes of the old writer's last
  request land first. The old writer finishes what it is running; its answer still reaches the asker.
- **Sleep and wake:** a hidden tab sends `vis: 0`, a visible one `vis: 1`; the order in 1 does the rest. A tab frozen
  before it said so is skipped after 12 s by each asker (1). When it wakes, rule 3 makes its late handling of old asks
  harmless; its presence change ends the skips, and everyone treats it as a candidate again.

## 5. Cancel and timeout

- No answer in 5 s: "Waiting for the GM…" with Cancel. Cancel sends the same `q` as a cancel: a writer that hasn't run it
  records it as cancelled and answers "Cancelled: nothing changed"; if it ran already or is running, the answer says
  what happened.
- No final answer in 60 s, or 15 s after Cancel: the asker sends a last cancel and stops with "The GM didn't answer.
  Check the chat before trying again." The timer is armed before every send, also when the asker itself is the writer.
- Offline at the click: refused at once ("Not connected"). Leaving the lobby settles open requests.

## 6. Cost on the free Cloudflare plan

- **Row writes:** the handler's own docs (a buy: sheet + stock + chat line = 3) plus 1 for `gmdone`. A cancel: 1.
  Refusals and "already done": 0. Nothing per resend.
- **Messages:** ask + ack, sync + ack, answer + ack: about 6 per request, all to single peers (`emit` with `to`).
  Resends only while unanswered, at most one in flight. One presence delta per visibility change of a table tab.
- **Reads:** none extra (the sync reads nothing).
