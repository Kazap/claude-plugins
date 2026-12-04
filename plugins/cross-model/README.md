# Kazap Cross-Model Review

A Claude Code plugin with one command, `/cross-model:review [path] [--fix]`. It runs the panel of
the `adversarial` plugin's review (up to 6 read-only Claude lenses and an independent Claude
skeptic for every critical/high defect) plus one review by each model from another family you have
access to and authorize: OpenAI through the Codex CLI, Google through the Antigravity CLI, and
other makers (DeepSeek, Zhipu, MiniMax, NVIDIA and more) through opencode, one model per maker.
Everything lands in one report that says who found each row, and fixes are applied only after
confirmation, or automatically with `--fix`.

**It sends content to those providers.** It only runs when you ask for it by name. For a review
that keeps everything in your Claude Code session, use `/adversarial:review` from the
[`adversarial`](../adversarial) plugin.

## Install

Add the Kazap marketplace in Claude Code, then install the `cross-model` plugin from it; the root
README of [Kazap/claude-plugins](https://github.com/Kazap/claude-plugins) has the commands. The
plugin works on its own: it carries its own copy of the review it builds on.

Requires Claude Code with the Workflow tool and a shell, plus at least one of the Codex CLI, the
Antigravity CLI or opencode, installed and logged in (opencode's free tier needs no login). Install
those tools by their own instructions.

## Usage

```
/cross-model:review docs/plan.md   # panel + authorized external models
/cross-model:review setup          # (re)do the setup for this project
/cross-model:review revoke openai  # stop sending this project to OpenAI
```

Reports and questions come in the language of the conversation. Quotes from the target stay
verbatim.

The first run in a project runs a setup: it checks which supported CLIs are installed and logged
in, lists their models (never Claude models), and asks you to authorize each provider after
showing what it would receive. Authorization is per person (the machine user) and per project
(the repository of the target, identified by its `origin`), kept in
`~/.claude/adversarial/cross-model.json`, never in the project. Each run says in one line where the
content goes. All permission prompts are answered before anything is sent, external tools run
read-only, a provider that fails or takes more than 10 minutes is reported as failed, and the
report says which reviewer, Claude lens or external model, found each row.

Each external tool keeps its natural behavior: it may read any file it can reach on your machine
and load its own global instructions, memories, history and plugins, and all of that may reach its
provider. The plugin does not filter it. opencode's free models (`opencode/*-free`) go through
opencode's own service and its free-tier terms, which the setup notice states. A plain request for
an adversarial review never starts this command, and no other skill can start it.

## What the plugin runs

- It ships no scripts of any kind, hooks or MCP servers. Every file is Markdown, JSON, the PNG icon
  or the plain-text LICENSE.
- It calls the Codex, Antigravity and opencode CLIs you already have installed, through your
  normal Claude Code permission prompts; it pre-approves nothing. It asks each one whether it is
  logged in and which models it offers, then has it review the target, without prompts of its own,
  in its read-only mode: Codex in its read-only sandbox, Antigravity in plan mode inside its sandbox
  with writes and commands denied, and opencode with its plan agent and shell, edits and web fetch
  denied for that run only. It downloads nothing. Those tools send the content to the providers you
  authorized, under your own accounts or opencode's free tier.
- The Claude panel runs through Claude Code's Workflow tool, with a script Claude writes in your
  session from `base-review/references/workflow-spec.md`; every agent prompt is read-only.
- It writes `~/.claude/adversarial/cross-model.json` with your choices, and edits files in your
  project only to apply fixes you approved, or, with `--fix`, the verified ones, after backing up
  the files that are not clean in git.

## Layout

- `skills/review/` is the `/cross-model:review` skill: the setup, the external providers and their
  prompt, in `references/`.
- `base-review/` is a copy of the `adversarial` plugin's review skill (`SKILL.md` and
  `references/`), whose procedure this skill follows. It is not a skill of this plugin. Development
  happens in [Kazap/claude-plugins](https://github.com/Kazap/claude-plugins), where a test keeps
  the copy identical to `plugins/adversarial/skills/review/`.

## Privacy

Kazap Tecnologia receives no data from this plugin. It sends content to the providers you
authorize, and to Anthropic as part of your Claude Code session. See [PRIVACY.md](PRIVACY.md).

## License

[MIT](LICENSE) © Kazap Tecnologia
