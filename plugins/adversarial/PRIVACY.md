# Privacy policy: adversarial plugin

Effective date: 2026-12-04. Publisher: Kazap Tecnologia.

This policy covers the `adversarial` Claude Code plugin and its command, `/adversarial:review`.
Kazap Tecnologia operates no server for it and receives, collects or retains none of your data.

**What changed in 3.1.1.** Earlier versions also held `/adversarial:cross-model-review`, which sends
content to other model makers. It moved to its own plugin, `cross-model`, with its own privacy
policy. This plugin makes no network calls and sends nothing to any other service.

## What it reads

- The target you choose: the files or directory you name, a diff, or the text of a design or plan
  from the current conversation.
- Context the review needs: files in your repository that the target relies on, opened read-only,
  and git metadata such as `git status`, `git ls-files`, `git log`, `git show` and `git diff`.

It does not look for personal data. It reads no credentials, tokens, environment variables or
files outside what the review needs, and it uses no connectors or MCP servers.

## Where that content goes

The review is done by Claude subagents dispatched through Claude Code's Workflow tool (or, where
that tool is missing, through the Agent tool or by Claude itself in the same conversation), in your
session and under your own Claude account. The content they read is processed by Anthropic as
part of that session, under the terms that already apply to your use of Claude. This command
makes no network calls and sends nothing to any other service, including Kazap Tecnologia.

## What it writes

- Fixes you approve, or, when you run with `--fix`, the fixes it verified, written to the files
  under review. Fixes outside the target files always ask first.
- The review workflow script, which Claude writes from the plugin's specification the first
  time a review needs it in a session (and fixes in place if a run fails), in your Claude Code
  session's scratchpad directory on your machine.
- Before the first edit, a backup copy of every file about to be edited that is not clean in git,
  saved in your Claude Code session's scratchpad directory on your machine.

It keeps no logs, analytics or telemetry.

## Retention

Kazap Tecnologia retains nothing, because it receives nothing. Backup copies stay in your local
scratchpad directory, under your control. Data held by Anthropic follows its own policies and your
agreement with it.

## Children

The plugin is a developer tool and is not directed to anyone under 18.

## Changes

Changes to this policy are published in this file, and its history is the git history of
https://github.com/Kazap/claude-plugins.

## Contact

Open an issue at https://github.com/Kazap/claude-plugins/issues. Report a security issue privately,
as [SECURITY.md](SECURITY.md) says.
