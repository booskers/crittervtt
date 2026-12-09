# Second-round review of 8082d7a, 5456ca1, c6a2889, 878c4ec — 2026-12-09
1. medium — PF2e dying (~15779): sysApply uses conds.dying/conds.wounded, but the sheet uses d.dying/d.wounded (~8011). Fix: use d.dying/d.wounded; Wounded +1 when Dying clears on heal; death at 4 − Doomed.
2. medium — folTrail (~15104): stepping back by straight-line distance ends between squares on diagonals. Fix: snap to square centres, or count back by path squares.
3. low — undo (~15883): `conds` is restored whole, wiping others' condition changes. Fix: compare and restore per key inside conds.
4. low — Savage soak (~15912): a soak that removes every wound from the hit should also clear Shaken.
5. low — Shadowrun (~15837): healing either track clears Unconscious even if the other is still full. Fix: only when both are below max.
6. nit — folDiff cleanup (~15161): owner and co-owner both clean up; the !old.size guard skips the first walk on an empty board. Fix: owner only (co-owner when the owner is absent); use a "first snapshot received" flag.
