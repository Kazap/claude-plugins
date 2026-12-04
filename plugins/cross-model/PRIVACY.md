# Privacy policy: cross-model plugin

Effective date: 2026-12-04. Publisher: Kazap Tecnologia.

This policy covers the `cross-model` Claude Code plugin and its command, `/cross-model:review`.
Kazap Tecnologia operates no server for it and receives, collects or retains none of your data.
Until 2026-12-04 this command shipped in the `adversarial` plugin as
`/adversarial:cross-model-review`, with the same behavior.

It runs only when you ask for it by name. A plain request for an adversarial review never starts it,
and no other skill can start it.

## What it reads

- The target you choose: the files or directory you name, a diff, or the text of a design or plan
  from the current conversation.
- Context the review needs: files in your repository that the target relies on, opened read-only,
  and git metadata such as `git status`, `git ls-files`, `git log`, `git show` and `git diff`.
- Whether `codex`, `agy` and `opencode` are installed and logged in (`codex login status`,
  `agy models`, `opencode models`), and their list of models. It does not read the content of their
  credential files.

## What it sends, and to whom

The Claude panel runs as Claude subagents in your session, under your own Claude account; the
content they read is processed by Anthropic as part of that session.

For each provider you authorized for the project of the target (OpenAI, through the Codex CLI;
Google, through the Antigravity CLI; other makers such as DeepSeek, Zhipu, MiniMax or NVIDIA,
through opencode), every run sends, under your own account with that provider or through
opencode's own service:

- the target, including conversation text or a diff;
- the verified facts given to the reviewers, whole, even when they quote files of another project;
- any file the external tool manages to read on your machine, inside or outside the project;
- whatever the external tool loads on its own: its global instructions, memories, history and
  plugins.

opencode's free models (names ending in `-free`, under the `opencode/` route) go through
opencode's own service (OpenCode Zen) and then to the model's maker, under the free tier's terms,
which are usually looser about how prompts and code are used, retained or used for training. The
setup notice says so before you authorize one.

The plugin does not filter any of this. Secrets or personal data in any of it are sent too. What
each provider does with it follows your agreement with that provider.

The external tools run read-only (`codex exec -s read-only`; `agy` in plan mode, in its sandbox,
with file writes and commands denied; `opencode` with the plan agent and shell, edits and web
fetch denied for that run), through your normal Claude Code permission prompts.

## What it writes

- `~/.claude/adversarial/cross-model.json`, on your machine and outside every project: for each
  project, which providers you authorized or refused, the chosen model and the date. It is never
  written inside a project, and a copy found inside a project authorizes nothing. Delete the file,
  or run `/cross-model:review revoke <provider>`, to stop sending to a provider.
- Fixes you approve, or, when you run with `--fix`, the fixes it verified, written to the files
  under review. Fixes outside the target files always ask first.
- The review workflow scripts and the prompt and answer files of the external tools, in your Claude
  Code session's scratchpad directory on your machine. The external tools' files are deleted at the
  end of the run.
- Before the first edit, a backup copy of every file about to be edited that is not clean in git,
  saved in the same scratchpad directory.

It keeps no logs, analytics or telemetry.

## Retention

Kazap Tecnologia retains nothing, because it receives nothing. Backup copies stay in your local
scratchpad directory and the configuration stays in your home directory, under your control. Data
held by Anthropic, OpenAI, Google, opencode or any other model maker follows their own policies and
your agreements with them.

## Children

The plugin is a developer tool and is not directed to anyone under 18.

## Changes

Changes to this policy are published in this file, and its history is the git history of
https://github.com/Kazap/claude-plugins.

## Contact

Open an issue at https://github.com/Kazap/claude-plugins/issues. Report a security issue privately,
as [SECURITY.md](SECURITY.md) says.
