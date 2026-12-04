# Kazap Adversarial Review

A Claude Code plugin with one command, `/adversarial:review [path] [--fix]`. It runs up to 6
read-only reviewers in parallel, each with a question calibrated to the content, sends critical and
high findings to an independent skeptic, and only applies fixes with confirmation, or automatically
with `--fix`. Nothing leaves your Claude Code session.

Works best with the Workflow tool (multi-agent script orchestration) in Claude Code. The plugin ships
no script: Claude writes the review workflow in your session from a written specification.

Without the Workflow tool (the desktop app, claude.ai, or a session where it is not enabled),
`/adversarial:review` still runs, in a weaker mode it names in the report:

- **Subagents** (the Agent tool is available): the same lenses and skeptics run as separate
  subagents with the same prompts. Claude checks their JSON output itself, with no schema validation.
- **Single context** (no Agent tool either): Claude runs every lens and then a separate refutation
  pass itself. The review is not independent, so `--fix` applies nothing automatically there.

Only a missing tool selects a fallback. A denied permission or a failed workflow ends the run.

## Install

Install `adversarial` from the Claude plugin directory, or add the Kazap marketplace in Claude
Code and install it from there; the root README of
[Kazap/claude-plugins](https://github.com/Kazap/claude-plugins) has the commands.

## Usage

```
/adversarial:review docs/plan.md          # review a file, ask before every fix
/adversarial:review app/services/ --fix   # review a directory, auto-apply verified fixes
/adversarial:review                       # review the design or plan in the conversation
```

Reports and questions come in the language of the conversation. Quotes from the target stay
verbatim.

### From another skill

Claude can also start the review on its own, and other skills can call it: tell Claude, in the
calling skill's instructions, to invoke the `adversarial:review` skill with the target path (for
example, "when the document is written, run the `adversarial:review` skill on it"). When it is
called this way, `--fix` only counts if the user typed it in their own command; a flag added by
the calling skill is ignored, and every fix goes through a question. At the end, the review hands
back a summary (applied fixes, open rows, decisions, revert list) instead of asking follow-ups, so
the calling skill can continue.

The calling skill's instructions can also hand the review:

- **required lenses** (`{key, question, effort?, model?}`), included as given;
- **facts** it already verified, and **references** to read for context but not review;
- **settled points**: findings that contest one without a new fact are listed as repeated, not asked;
- a **scope** of passages for a narrow round;
- **hand-back categories**: findings of those kinds are verified but returned to the caller unasked,
  so it can treat them with its own rules.

The caller owns the loop: the review does not offer a second round, and its summary says which
applied fixes changed a rule.

## When to use this plugin and when to use another

Fixed-checklist tools give cheap, guaranteed coverage. This plugin trades that for depth
calibrated to the content: it is narrower by design, not exhaustive. Each review costs a few
minutes and a few hundred thousand subagent tokens. Combine both approaches instead of swapping
one for the other.

- Already implemented code, with the guaranteed correctness and cleanup checklist → `/code-review`
- Cleanup, reuse and simplification only → `/simplify`
- Multi-agent security audit → a dedicated tool, if installed (e.g. `claude-security:scan`)
- Deterministic checks already configured (linter, coverage, scanner) → prefer them
- Design, plan, spec or code where the value lies in reasoning about THIS content → this plugin

## Layout

- `skills/review/` is the `/adversarial:review` skill: `SKILL.md`, `references/` and the behavior
  scenarios in `evals/evals.json`, several taken from real runs.
- `skills/review/references/workflow-spec.md` specifies the review workflow. A subagent usually writes
  the script from it the first time it is needed in a session (and fixes it if a run fails),
  copying in the fixed agent instructions it quotes and the output schemas in
  `references/schemas/`, so the spec and the script normally stay out of your conversation.
  Everything that changes per run goes through `args`.
- `skills/review/references/fallback.md`: how the review runs without the Workflow tool.
- Development happens in [Kazap/claude-plugins](https://github.com/Kazap/claude-plugins), under
  `plugins/adversarial/`.
  [Kazap/adversarial-review-plugin](https://github.com/Kazap/adversarial-review-plugin) is a
  mirror of that folder alone, with the plugin at its root; open issues and pull requests in
  Kazap/claude-plugins.
- Behavior cases for `claude plugin eval` live in Kazap/claude-plugins' `tests/adversarial/evals/`:
  the skill starts from a plain request, and a calling skill can start it without its `--fix` being
  honored. See that repository's README for the command.

## What the plugin runs

- It ships no scripts of any kind, hooks or MCP servers. Every file is Markdown, JSON, the PNG icon
  or the plain-text LICENSE.
- `/adversarial:review` makes no network calls and reads no credential, token or environment
  variable.
- The review runs through Claude Code's Workflow tool, with a script Claude writes in your session
  from `workflow-spec.md`. The spec allows only the runtime's `agent()`, `pipeline()`, `parallel()`,
  `phase()` and `log()`, one agent per lens plus one skeptic per critical/high defect (decisions
  are not sent to it). Every agent prompt is read-only: agents may use Read, Grep, Glob and
  read-only commands (ls, cat, git log, git show, git diff), and are told never to edit files or
  touch git state, packages or external services.
  The plugin pre-approves no tool, so the Workflow call goes through your normal permission prompt.
  The fallback modes keep the same read-only rule.
- The skill itself may edit files in your project only to apply fixes you approved, or, with
  `--fix`, the verified ones; it backs up files that are not clean in git first.

## Privacy

Kazap Tecnologia receives no data from this plugin. The review runs entirely in your Claude Code
session. See [PRIVACY.md](PRIVACY.md).

## License

[MIT](LICENSE) © Kazap Tecnologia
