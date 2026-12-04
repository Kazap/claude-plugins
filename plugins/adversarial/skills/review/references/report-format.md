# Report format and question shapes

Everything below is written in the user's language. The labels here are examples in English; translate them. The application rules live only in SKILL.md, Phase 6.

## 1. Header (one line)

```
Lenses: 4 (1 failed: delivery-path, returned nothing) · 20 raw findings, 14 rows, 2 decisions, 2 refuted · 2 min 43 s · 268k tokens
```

Every number is counted from the workflow result or your consolidated list. Duration and tokens come from the `Workflow` completion notification; leave them out if it doesn't carry them, and always in modes 2 and 3, which have no single run to measure.

Before those numbers, joined by ` · `, the line names what limited this run, in this order and only when it applies: the mode outside mode 1 (`Mode: subagents (no Workflow)` or `Mode: single context (no Workflow, no subagents: not independent)`); a `--fix` that does not count, with the reason (SKILL.md, "Implicit invocation" and "Single-context mode"); no fingerprint without a shell; a lens whose effort or model could not be passed. Each was already said in one line at the start; the header keeps it in the report, where the person reads before answering.

```
Mode: single context (no Workflow, no subagents: not independent) · --fix from the calling skill not applied, since only a --fix you type counts: every fix is asked · Lenses: 2 · 3 raw findings, 3 rows, 0 decisions, 0 refuted
```

## 2. Table

| # | Severity | Problem | Location | Lenses | Verification |
|---|---|---|---|---|---|
| 1 | high | One sentence. | §4.2, "Retention" | 2 | confirmed |
| 2 | medium | One sentence. | `lib/x.ts:42` | 1 | checked by me |
| 3 | medium | One sentence. | §7.2 | 3 | confirmed (was high) |
| 4 | medium | One sentence. | §3 | 1 | checked by me · conflicts with #5 |
| 5 | low | One sentence. | §5 | 1 | unverified · conflicts with #4 |

- Sorted critical → low. Short cells. Decisions are not in the table.
- No diff inside the table: a markdown cell can't hold a multi-line diff.
- `#n` names a table row only. Never refer to a raw finding by its position in the workflow result ("the original #5", "#6 and #16 were high"): it collides with the row numbers. Name the lens instead.
- Verification values: `confirmed` (skeptic), `confirmed (was <severity>)`, `checked by me`, `unverified`, plus the marks of SKILL.md Phase 5 steps 7 and 8 and `outside the target` when they apply.
- A merged row whose severity went DOWN carries the reason in its fix block.
- A heading quoted in Location stays verbatim, like any quote.

## 3. Fixes (below the table, one block per row, same #)

For files, a fenced unified diff:

````
**#2** · `lib/x.ts:42`
```diff
- const ttl = 60
+ const ttl = 60 * 60
```
````

For prose, the literal text before and after, in the document's own language:

```
**#1** · §4.2, "Retention"
Before:
> - Logs are kept for 30 days and then deleted by the nightly job.
After:
> - Logs are kept for 30 days and then deleted by the nightly job, except logs under a legal hold, which the job skips.
```

Never a description of the change ("tighten the wording of §4.2"), even when a fix rewrites several items: quote each item's current text under "Before". "Before" quotes the passage the fix changes, and the block's location names where the new text goes.

**Combined.** Rows that share a passage (SKILL.md Phase 5 step 8, item 5) get one more block after theirs, titled with their numbers ("Combined #1 + #2 + #4"), holding the whole passage with all of them applied, written out in full: never "[…]", "rest of #2" or a row number standing for text.

## 4. Decisions, conflicts, refuted

- **Decisions:** `D1`, `D2`… One line each with the question and the options, recommended first.
- **Conflicts:** which rows, and what each fix would leave in place. A reconciling option you wrote is labeled as yours.
- **Refuted:** one line each: the problem, who refuted it, and why.
- **Repeated** and **Handed back** (only when a calling skill sent settled points or hand-back categories): one line each with the problem and the settled point's ID or the category, under a heading that says the calling skill will handle them. They are not in the table and get no question here.

## 5. Questions

**Application question, without `--fix`:**

| Option | Meaning |
|---|---|
| All verified (Recommended) | every row whose verification is not `unverified`, `fix written by me`, `outside the target`, `changes a business rule`, a fix with a placeholder, or in conflict |
| Critical and high only | same filter, critical/high rows only |
| Pick item by item | follow-up calls: batches of up to 4 rows per multiSelect question |
| None | nothing is applied |

Its description says which rows only enter through "Pick item by item". Drop "All verified" or "Critical and high only" when it would select nothing or the same set as the other.

Conflicts, decisions, and the backup question for files with uncommitted changes are separate questions; put them in the same call while they fit.

Why not severity buckets as the main choice: in the real runs the user selected every bucket every time, and the only rejection came from a separate decision question. The real choices are decisions and conflicts, so they get their own questions.

**With `--fix`:** the same application question, restricted to the rows the gate sends to a question: "All verified (Recommended)" / "Pick item by item" / "None", with the same filter and the same drop rule. Rows the gate applies automatically are not in it. Decisions, conflicts, and the backup question stay separate.

**Recommended options for the other questions:**

| Question | Recommended |
|---|---|
| Re-run failed lenses | Re-run |
| Re-run after the integrity stop | Re-run |
| Reuse the report after a new invocation | Reuse |
| File with uncommitted changes | Apply on top, with a backup |
| Conflict | your reconciling option when one exists; otherwise the side with the higher verified severity; on a tie, no recommendation |
| Second round | no default; say what changed and let the user pick |

## 6. Special outcomes

- **All clear:** header line, then `4 lenses found no problems.`, then the "Refuted" list if any.
- **A lens failed:** header line, then `delivery-path did not run (returned nothing: skipped or API error), so that risk is unreviewed.`, then whatever the other lenses produced (table, decisions, refuted), then the re-run question. Never the all-clear line.
- **Run stopped by the integrity check:** header line, what changed (file and hash), that nothing was consolidated or applied, and the re-run question.
