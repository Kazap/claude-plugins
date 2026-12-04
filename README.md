# Kazap Claude Code plugins

A [Claude Code](https://code.claude.com) plugin marketplace published by Kazap Tecnologia.

## Install

```
/plugin marketplace add Kazap/claude-plugins
/plugin install adversarial@kazap
/plugin install auto-improvements@kazap
```

## Plugins

| Plugin | Commands | What it does |
|---|---|---|
| [`adversarial`](plugins/adversarial) | `/adversarial:review [path] [--fix]`<br>`/adversarial:cross-model-review [path] [--fix]` | Adversarial review of a design, plan, spec or code. Up to 6 read-only lenses calibrated to the content, an independent skeptic for every critical/high defect, and fixes applied only after confirmation or with `--fix`. The cross-model command adds models you authorize from OpenAI (Codex CLI), Google (Antigravity CLI) and other makers (opencode), and sends content to them. |
| [`auto-improvements`](plugins/auto-improvements) | `/auto-improvements:improve` | Retrospective of the current session. Finds what should have gone better (corrections, rework, failed commands, wrong skill steps, rejected permission prompts) and proposes recording each learning in the right place: global or project `CLAUDE.md`, memory, a user-owned `SKILL.md`, or a hook or permission in settings. Writes only the items you approve, one by one. |

### adversarial

- `/adversarial:review` runs a panel of read-only Claude lenses through Claude Code's Workflow
  tool. Nothing leaves your Claude Code session. Without the Workflow tool it falls back to
  subagents or to a single-context review, and the report names the mode.
- `/adversarial:cross-model-review` runs the same panel plus one general review by each external
  model you authorize, one model per maker: OpenAI through the Codex CLI, Google through the
  Antigravity CLI, and other makers (DeepSeek, Zhipu, MiniMax, NVIDIA and more) through opencode,
  including its free tier, and merges everything into one report that says who found each row. **It
  sends the target, the verified facts and whatever each tool reads or loads on its own (any file
  it reaches, its global instructions, memories, history and plugins) to those providers, under
  your own accounts.** It only runs when you ask for it by name; a plain request for an
  adversarial review runs `/adversarial:review`.
  - Requires at least one of the Codex CLI, the Antigravity CLI or opencode, installed and logged
    in (opencode's free tier needs no login), besides the
    Workflow tool.
  - The first run in a project runs a setup: it detects the tools, lists their models (never
    Claude models) and asks you to authorize each provider for that project.
    `/adversarial:cross-model-review setup` redoes it, and
    `/adversarial:cross-model-review revoke <provider>` stops sending to a provider. Choices
    are kept per machine user in `~/.claude/adversarial/cross-model.json`, never in the project.
  - External tools run read-only, after every permission prompt of the run is answered, and a
    provider that fails or takes more than 10 minutes is reported as failed.

See the plugin's [README](plugins/adversarial/README.md) and
[PRIVACY.md](plugins/adversarial/PRIVACY.md) for the details.

### auto-improvements

- `/auto-improvements:improve` runs in your Claude Code session and sends nothing outside it. It also
  starts from a plain request ("do a retro", "what did we learn", in any language), and
  may offer itself once, at the end of a task, after repeated corrections.
- **It can change Claude Code's settings, including hooks and permission rules**, but only for a
  proposal you approved after seeing the exact file and JSON. It never commits, never writes
  secrets, and keeps personal data out of files shared with a team.

See the plugin's [README](plugins/auto-improvements/README.md) and
[PRIVACY.md](plugins/auto-improvements/PRIVACY.md) for the details.

## Development

Each plugin lives in `plugins/<name>/` with its own `.claude-plugin/plugin.json`, which holds its
version. Development tests live in `tests/<name>/`, outside the plugin folders, so they are never
installed. Before publishing a change:

```
claude plugin validate .
node tests/adversarial/test-workflow-spec.mjs
```

`adversarial` ships no script: Claude writes its review workflow in each session from
`plugins/adversarial/skills/review/references/workflow-spec.md`. The test runs a script written
from that spec, `tests/adversarial/reference-workflow.js` by default, with simulated agents and
checks it against the spec and the schemas. After changing the spec, have Claude write a new
script from it and pass its path to the test.

Behavior evals run real models, so they cost tokens. For `adversarial`, the two cases without
Workflow run a full review: about US$ 1.80 per run in `natural-language-trigger` (subagents) and
US$ 0.40 in `caller-skill-no-autofix` (single context); the cross-model trigger case costs about
US$ 0.15 per run.
Run them from the repository root, so the cases can load the plugin from `plugins/`:

```
claude plugin eval . --eval-dir tests/adversarial/evals --ablation none --scaffold --allow-tools Edit Write
```

`auto-improvements` has three trigger cases in `tests/auto-improvements/evals/`: a plain request for a
retro starts `auto-improvements:improve` without writing anything, while a direct request for one hook
and a plain "remember X" do not start it. They keep Edit, Write and Bash out of reach:

```
claude plugin eval . --eval-dir tests/auto-improvements/evals --ablation none
```

The `natural-language-trigger` and `caller-skill-no-autofix` cases keep Workflow out of reach, so the
review runs there in a fallback mode: subagents in `natural-language-trigger`, and a single context in
`caller-skill-no-autofix`, which also keeps the Agent tool out. Their graders check how it starts and,
in `caller-skill-no-autofix`, that nothing is edited and that the final message names the
single-context mode and says the caller's `--fix` authorizes no automatic fix.

`cross-model-review` follows the review's spec and procedure, so the workflow test above covers
its Claude panel. Its own evals (`cross-model-trigger-by-name`, and the `not-cross-model` grader of
`natural-language-trigger`) check only when it starts; they keep Bash and Workflow out of reach, so
nothing is sent to any external provider. An end-to-end check calls the real CLIs and sends content to
those providers: run it by hand on a throwaway repository with fictitious content, never on real
code. The Codex, Antigravity and opencode flags in
`plugins/adversarial/skills/cross-model-review/references/providers.md` were checked against
`codex-cli` 0.167.1, the Antigravity CLI and opencode 1.19.5 on 2026-11-12; recheck them when a
tool updates.

The Claude plugin directory lists each plugin from a mirror repository that holds only that
plugin's folder, at its root. A plugin in a subfolder has every version held for a reviewer when
it ships scripts the validator can't follow, such as a Workflow script, and moving the plugins to
this repository's root would install the tests with them. After pushing `main`, update the mirror:

```
git subtree push --prefix plugins/adversarial https://github.com/Kazap/adversarial-review-plugin.git main
git subtree push --prefix plugins/auto-improvements https://github.com/Kazap/auto-improvements-plugin.git main
```

Mirrors receive no direct commits. Plugin users still install from this marketplace.

Plugin icons are square PNGs at `plugins/<name>/.claude-plugin/icon.png`; their SVG sources live in
`design/`, outside the plugin folders.

All content in this repository is written in English.

## License

[MIT](LICENSE) © Kazap Tecnologia
