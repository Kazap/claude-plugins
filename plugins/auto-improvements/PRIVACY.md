# Privacy policy: auto-improvements plugin

Effective date: 2026-11-29. Publisher: Kazap Tecnologia.

This policy covers the `auto-improvements` Claude Code plugin (`/auto-improvements:improve`). The
plugin runs entirely inside your own Claude Code session. Kazap Tecnologia operates no server for
it and receives, collects or retains none of your data.

## What the plugin reads

- The current conversation, to find corrections, rework and other moments worth recording.
- The files a learning could already live in: `~/.claude/CLAUDE.md`, the project's `CLAUDE.md`,
  `CLAUDE.local.md` and `.claude/rules/` files,
  the project's memory index and memory files (including `retro-history.md`), the `SKILL.md` of a skill used in the session, and
  Claude Code settings files (`~/.claude/settings.json`, `.claude/settings.json`,
  `.claude/settings.local.json`).
- Directory listings and resolved paths (`ls -la`, `realpath`, `find`) to tell whether a skill is
  yours, a plugin's or synced from elsewhere, and `git check-ignore` to confirm a
  `CLAUDE.local.md` is not committed.

The plugin does not look for personal data. It reads no credentials, tokens or environment
variables, and it uses no connectors or MCP servers.

## Where that content goes

The retrospective is done by Claude in your session and under your own Claude account. The content
it reads is processed by Anthropic as part of that session, under the terms that already apply to
your use of Claude Code. The plugin makes no network calls and sends nothing to any other service,
including Kazap Tecnologia.

## What the plugin writes

Only the items you approve, one by one, after seeing each diff, on your machine:

- lines in `~/.claude/CLAUDE.md`, the project's `CLAUDE.md`, an existing git-ignored
  `CLAUDE.local.md`, or a `.claude/rules/` file;
- memory files in Claude Code's per-project memory directory and their lines in its index;
- a `SKILL.md` of a skill you own;
- Claude Code settings files, through the `update-config` skill: hooks (commands Claude Code runs
  on its own in later sessions) and permission rules;
- with a separate yes at the end of a retro, `retro-history.md` in the project's memory directory:
  one line per item with the date, whether it was applied, skipped or suggested, its destination
  and a short title. It holds no quotes from the conversation, secrets or personal data, and it is
  not committed.

It never writes secrets, tokens or credentials, even if they appeared in the conversation, and it
never writes personal data (names, emails, home-directory paths) to files shared with a team, such
as the project's `CLAUDE.md`, `.claude/rules/` or `.claude/settings.json`. Facts about you go only to your personal
`~/.claude/CLAUDE.md` or to project memory, which is not committed. The plugin never commits.

It keeps no logs, analytics or telemetry, and stores nothing else.

## Retention

Kazap Tecnologia retains nothing, because it receives nothing. What the plugin writes stays in your
files, under your control; you can edit or delete any of it. Session data held by Anthropic follows
Anthropic's own policies.

## Children

The plugin is a developer tool and is not directed to anyone under 18.

## Changes

Changes to this policy are published in this file, and its history is the git history of
https://github.com/Kazap/claude-plugins.

## Contact

Open an issue at https://github.com/Kazap/claude-plugins/issues.
