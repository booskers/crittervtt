# Critter feature tasks

One fresh session per brief, in build order: **t2 → t1 → t3 → t4 → t5 → t6 → t7 → t8a → t8b → t8c → t9 → t10 → t11a → t11b → t11c**.
`crittervtt/PLAN.md` is the spec (tick its boxes when a feature is built AND checked).
`AGENTS.md` is the map + workflow — the lead-and-workers `docs/map.md` / `docs/workflow.md` equivalent.
Briefs are pointers, not copies: never paste PLAN.md content into them.

## Per feature

1. Open a **fresh session**. Default model is the workhorse (`opencode-go/deepseek-v4-pro`, set in `opencode.jsonc`).
   For **t2**, **t8a**, **t9** and **t11a**, switch the session model to `opencode-go/glm-5.4` first.
2. Prompt: `Implement tasks/tN-<slug>.md. Read AGENTS.md first.` — nothing else.
3. The worker greps the AGENTS.md anchors, reads only slices, edits surgically. No whole-file reads.
4. Verification: the worker calls the **checker** subagent with the brief's done-criteria.
   For t2/t8a/t9/t11a, or any diff that feels risky, also call **reviewer** with the commit range.
   Review fixes go back to the same worker session (it still has the context).
5. Commit (`feat: …`), tick the PLAN.md boxes, report ≤10 lines in the lead-and-workers report format:
   `T<id> done|blocked · commit hash · files · checks result · notes · questions`.
6. Next feature = **new session**. If a feature runs long, commit and `/compact` rather than carrying everything.

## Rules

- No parallel workers: every feature touches `crittervtt/crittervtt.html`. Serialize.
- No Homebase protocol changes; shared state goes through existing lobby docs (`stateWrite`, `putShape`, `persistEnt`).
- Deploy / republish / push only when the owner asks (release routine in AGENTS.md).
- Non-blocking questions go in `questions.md` (question, choices, recommendation, what waits) — not in chat.
- `brief-template.md` is the shape for any new task.
