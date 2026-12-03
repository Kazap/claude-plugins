# Kazap Auto Improvements

A Claude Code plugin with one command, `/auto-improvements:improve`. It reviews the current
conversation for what should have gone better (your corrections, rework from missing context,
commands that failed until the right form appeared, a skill that prescribed the wrong step,
permission prompts you kept rejecting) and turns each learning into a concrete proposal: the file,
the diff and the evidence from the session. Nothing is written until you approve that item.

## Install

```
/plugin marketplace add Kazap/claude-plugins
/plugin install auto-improvements@kazap
```

## Usage

```
/auto-improvements:improve                 # full retrospective of the session
```

You can also just ask, in any language: "do a retro of this session", "what did we learn",
"faz uma retro", "o que aprendemos nessa sessão". Started on purpose to record one thing, it skips
the full review and proposes only that item. A plain "remember X" is left to Claude Code's auto
memory, which saves it on its own. After two or more
corrections, rework or a long task, Claude may offer a retro in one line, at most once per
session and only at the end of a task; it starts only if you say yes.

Proposals, questions and the summary come in the language of the conversation. Text written to a
file follows that file's language; a new project file follows the repository's docs, a new
personal file follows your language.

## Where each learning goes

The first destination that fits wins, except that a recurring workflow, a review briefed by hand
more than once, or something Claude could not reach is checked against 6 and 7 before 3 to 5:

1. Something that must happen every time and a script or the permission system can do it → a hook
   or permission in the settings file that matches its scope (`.claude/settings.local.json` for a
   personal rule in this repo, the project's `.claude/settings.json` for the team,
   `~/.claude/settings.json` for every project), applied through Claude Code's `update-config` skill.
2. A wrong step in a skill you own → that skill's `SKILL.md`. Plugin skills are never edited: the
   retro proposes a note that corrects the behavior and suggests reporting the problem to the author.
3. A durable team convention for this repository → the project's `CLAUDE.md`, or
   `.claude/rules/<topic>.md` with `paths:` when it holds only for part of the repository.
4. A personal preference → `~/.claude/CLAUDE.md` when it holds in every project; project memory
   (or an existing, git-ignored `CLAUDE.local.md`) when it holds only in this repository or its
   scope is unclear. Personal rules never go to the project's `CLAUDE.md`.
5. A fact about you or about ongoing work → persistent memory.
6. A multi-step workflow that will recur → a suggestion to create a skill with `skill-creator`,
   saying whether only you should start it (`disable-model-invocation: true` for deploys, commits
   and other side effects). A specialized review briefed by hand more than once → a suggestion
   to create a subagent in `.claude/agents/` (team) or `~/.claude/agents/` (personal).
7. Something Claude could not reach (an external system you copied data from by hand, library
   docs newer than what it knew) → if nothing already loaded covers it, a suggestion of an MCP
   server, or a pointer to
   `claude-code-setup:claude-automation-recommender`. Destinations 6 and 7 are suggestions
   only: they are listed with the proposals but never asked for approval, and nothing is
   created or installed.

For hooks, the skill carries a short table (`skills/improve/references/hook-patterns.md`) that
maps what happened in the session to the event and matcher: formatting or lint after edits
(`PostToolUse`), fast tests each time Claude finishes a reply (`Stop`), files that must not be edited
(`PreToolUse`), a missed approval prompt (`Notification`), and when a permission rule is the
better fit. It proposes only commands the project already uses or, for a notification, an OS
command that exists on your machine.

With more than three candidates, the retro first lists them in one line each and asks which to
develop, so you only read the diffs you care about.

A rule that already exists is never duplicated. A rule that existed and was broken anyway becomes
an enforcement proposal (a hook or a local permission) or a rewording that is harder to miss. A
memory entry the session restated or broke can be promoted to a hook or, when it is a team
convention, to the project's `CLAUDE.md` or `.claude/rules/`, removing the memory entry in the same
approval.

At the end, with a separate yes, the retro adds one line per item (date, applied, skipped or
suggested, destination, short title) to `retro-history.md` in the project's memory directory. The
next retro reads it: a learning that comes back after being recorded becomes an enforcement
proposal, one you skipped is not proposed again without new evidence, and the summary says how
many earlier learnings came back. A
retro that finds nothing worth recording says so and stops.

## When to use this plugin and when to use another

- Update CLAUDE.md only, from the session → `claude-md-management:revise-claude-md`
- Recommend automations by analyzing the codebase → `claude-code-setup:claude-automation-recommender`
- Add one specific hook or permission you already know you want → `update-config`
- Review the conversation and route every learning to CLAUDE.md, memory, skills or settings → this plugin

## Layout

- `skills/improve/` is the `/auto-improvements:improve` skill: `SKILL.md`, the hook table in
  `references/hook-patterns.md`, and the behavior scenarios in `evals/evals.json`.
- Development happens in [Kazap/claude-plugins](https://github.com/Kazap/claude-plugins), under
  `plugins/auto-improvements/`. Trigger cases for `claude plugin eval` live in that repository's
  `tests/auto-improvements/evals/`. Run them from the repository root, so the cases can load the
  plugin: `claude plugin eval . --eval-dir tests/auto-improvements/evals -j 3 --no-publish`.

## What the plugin runs

- It ships no scripts, hooks or MCP servers, makes no network calls, and reads no credential,
  token or environment variable. Every file is Markdown, JSON, the PNG icon or the plain-text
  LICENSE.
- To build proposals, Claude reads the current conversation and the files a learning could live
  in: global and project `CLAUDE.md`, `.claude/rules/`, `CLAUDE.local.md`, the project's memory
  index and files (including `retro-history.md`), the `SKILL.md` of a skill used in the session,
  and settings files. To tell whether a skill can be edited, it may run read-only commands such as
  `ls -la`, `realpath`, `find` and `git check-ignore`.
- The skill writes only items you approved, one by one, after seeing each diff: lines in a
  `CLAUDE.md`, `CLAUDE.local.md` or `.claude/rules/` file, memory files and their index lines, a
  user-owned `SKILL.md`, or settings files; and, with its own yes, the `retro-history.md` lines
  described above.
- **It can change Claude Code's settings, including permission rules and hooks**, when you approve
  a proposal of that kind. An approved hook is a command that Claude Code will run on its own in
  later sessions (for example `pnpm eslint --fix` after an edit), and an approved allow rule lets a
  command run without asking. Each such proposal names the exact settings file and shows the exact
  JSON before you decide.
- It never installs MCP servers or plugins and never creates skills or subagents: those stay
  suggestions for you to act on.
- It never commits, never writes secrets or tokens that appeared in the conversation, and never
  puts personal data (names, emails, home-directory paths) in shared files such as the project's
  `CLAUDE.md`, `.claude/rules/` or `.claude/settings.json`.
- Outside Claude Code, where those files cannot be reached, it shows the proposals as text and
  applies nothing.

## Privacy

The plugin runs entirely in your Claude Code session; Kazap Tecnologia receives no data. See
[PRIVACY.md](PRIVACY.md).

## License

[MIT](LICENSE) © Kazap Tecnologia
