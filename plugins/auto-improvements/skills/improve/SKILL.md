---
name: improve
description: 'Retrospective of the current session: finds what should have gone better (user corrections, rework, failed commands, wrong skill steps, repeated permission prompts) and proposes recording each learning where it takes effect (a hook or permission, a fix to a user-owned SKILL.md, the project CLAUDE.md or .claude/rules, ~/.claude/CLAUDE.md, or memory), showing each diff and applying only what the user approves. Use when the user asks for a retro, lessons learned, a post-mortem of the session, "what did we learn", "do not make this mistake again", "fix the skill with what went wrong", or the same in any language (e.g. "faz uma retro", "o que aprendemos nessa sessão"). Also offer it in one line after two or more corrections, rework or a long task. Not for a plain "remember X": Claude Code auto memory saves that on its own.'
---

# Auto-improvements: session retrospective

The goal is that the next session does not repeat this one's friction. Each
learning becomes a concrete proposal (file, diff, reason) and is written only
after the user approves it. A retro that finds little is a good outcome:
inventing learnings fills CLAUDE.md and memory with noise, and that noise is
loaded into every later session.

This skill is for Claude Code: it reads and writes CLAUDE.md, memory, skill and
settings files on the user's machine. Where those files cannot be reached (for
example in Cowork or on claude.ai), say so and show the proposals as text
without applying anything.

## Language

Talk to the user in the language they use in the conversation: offers,
proposals, approval questions and the final summary. The content written to a
destination file follows that file's existing language and style; for a new
file in the project, use the language of the repository's docs (README, existing
instruction files); for a new personal file (`~/.claude/CLAUDE.md`, memory), use
the user's language.

## Entry modes

- **Explicit request**: the user asked for the retro. Follow the full flow below.
- **Single learning**: the user started this skill to record one specific
  thing. Skip the full review: pick the destination for
  that one item (step 2), build its proposal (step 3) and ask for approval
  (step 4). Offer a full retro afterwards only if the session had other clear
  friction.
- **Proactive**: you noticed signals (two or more corrections, rework, the end of
  a long task). Offer it in one line, naming the signal that actually occurred,
  e.g. "We had a few corrections this session. Want me to run a quick retro to
  record what we learned?" or, after a long task with no corrections, "Want a
  quick retro of this task? It may find nothing worth recording." Then wait
  for the answer. Do not run the retro without a yes. A yes only starts the retro:
  follow the full flow below, and each change still needs its own approval in
  section 4. Offer at most once per session, and at the end of a task, never in
  the middle of one.

## 1. Gather evidence

Reread the conversation and look for concrete moments:

- the user corrected a choice, a format, a tone or an assumption;
- the user confirmed a non-obvious approach ("yes, exactly like that"), which is
  also worth recording;
- a command failed for a stable reason (wrong flag, tool, path or environment,
  not a network blip or a typo) and the right form only appeared after several
  attempts;
- project context was missing (a convention, a build command, where something lives);
- a skill used in the session prescribed something wrong or missed a case;
- the user said "always do X" or "every time Y";
- the user complained about permission prompts, or rejected the same kind of
  tool call more than once (approved prompts are usually not visible to you, so
  do not infer them);
- the user missed a permission prompt or did not notice Claude was waiting for
  them, and said so;
- the same specialized review or analysis was briefed by hand more than once
  (the same checklist given to a subagent, the same long review prompt);
- work stalled because Claude could not reach something: an external system the
  user had to copy data from by hand (a tracker, a database, a dashboard), or
  library docs newer than what Claude knew (an API that turned out to be outdated);
- a multi-step workflow was done by hand and there is evidence it recurs (the
  user said so, it was repeated in this session, or it is a routine step such as
  a release or a deploy);
- an entry in memory (including one auto memory saved during this session)
  that this session restated or broke, when its right destination in section 2
  is stronger than memory: a promotion candidate (see section 3).

If the project's memory directory has `retro-history.md` (see section 5), read
it. A candidate that matches an item marked applied came back after being
recorded: treat it as a rule that exists but was broken (section 3). A
candidate that matches an item marked skipped is dropped unless this session
brings new evidence. A candidate that matches an item marked suggested is shown
again as a suggestion, noting that it was suggested before and is still open.

For each candidate, keep the evidence: what happened and what the user said,
quoted briefly. Word the learning at the scope the evidence supports. A single
remark about one artifact or task is dropped unless that situation will clearly
recur (name the recurring situation in the rule); it never supports a general
preference. When the
scope is unclear, say so in the Why line ("based on one remark") so the user can
narrow or widen it.
If part of the conversation was summarized (a compaction summary replaced
earlier messages), say that the retro covers only what is still visible, quote
only messages you can still see verbatim, and label anything taken from the
summary as "from the summary", not as a quote. A candidate supported only by the
summary is listed as a one-line title for the user to confirm, not turned into a
proposal, unless the user restates it.

Drop what will not recur: a one-off bug fix, or a preference that only applies
to this task. If the code or git history already records the fact, drop it only
when the session did not stumble over it; if the model missed it anyway, the
learning is where to look, and only when that place is not the ecosystem's
usual one (e.g. "integration tests run from scripts/ci/test.sh, not npm test"),
not the fact itself.

## 2. Pick the destination

Go in this order. The first destination that fits is the right one. Check 6
and 7 before 3 to 5 for a recurring workflow, a review briefed by hand more
than once, or something Claude could not reach: writing them as a text rule
would not remove the friction.

1. **Must happen every time, regardless of model judgment, and a script or the
   permission system can check or do it** ("always" about how to think, write or
   decide is not this: go to 3 or 4) (run something before or after an action,
   block a command, allow a permission): a hook or permission in the settings
   file that matches its scope: `~/.claude/settings.json` only if it holds in
   every project, the project's `.claude/settings.json` if the whole team wants
   it, `.claude/settings.local.json` if it is personal to this repo. A text
   instruction can be forgotten by the model; a hook is executed by the harness
   every time. To choose the event, matcher and command, read
   `references/hook-patterns.md` in this skill's base directory: it maps what
   happened in the session to a hook or permission rule, and lists what to check
   in the repository first. Do not hand-edit `settings.json`: apply it through the
   `update-config` skill (if that skill is not available, see section 4). For a permission requested repeatedly in this session,
   propose that specific allow rule here (local settings file, via
   update-config). Mention `fewer-permission-prompts` only as an optional
   separate follow-up, noting that it scans past transcripts and writes to the
   shared project `.claude/settings.json`; do not run it inside the retro.
2. **A defect in a specific skill's procedure**: that skill's `SKILL.md`, as long
   as the user owns it (see "Which skills can be edited").
3. **A durable way of working in this repository, useful to anyone on the team**
   (a convention, a build or test command, where something lives): the project's
   `CLAUDE.md`. Temporary state that will go stale (a migration in progress, a
   freeze, a deadline, who is working on what) is destination 5, even when the
   team cares about it. It is usually committed to git, so nothing personal goes
   there. Wording like "on this team", "in this repo" or "our convention"
   points here, even when the user repeats it with "always". A personal
   preference that applies only in this repo ("for me, here...") is not a team
   convention: it is destination 4. So is a correction with neither kind of
   wording when nothing in the repository (lockfile, linter config, existing
   docs) shows the team already follows it: treat it as destination 4 with
   unclear scope. When the convention holds only for part of the repository
   (one package, a directory, a file type), prefer `.claude/rules/<topic>.md`
   with a `paths:` frontmatter list of globs (e.g. `"src/api/**/*.ts"`): it
   loads only when Claude works on matching files. It is committed like
   `CLAUDE.md`.
4. **A personal preference or correction (how the user wants you to work)**:
   - if the user says or clearly implies it applies everywhere ("in any
     project", "in general"): `~/.claude/CLAUDE.md`, one line per rule. It is
     loaded into every session, so every line costs context;
   - if it applies only to this repository, or the scope is unclear: persistent
     memory as a feedback entry (it is per project and not committed). When the
     scope is unclear, say in the approval question which one you assumed. If
     the project already has a `CLAUDE.local.md` and `git check-ignore`
     confirms it is ignored, a repo-only rule may go there instead; never
     create one. If the
     session has no memory configured, use `~/.claude/CLAUDE.md` with the rule
     scoped in its own wording ("In <repository name>: ..."), and say in the
     approval question that it will be loaded in every project.

   Never put a personal rule in the project's `CLAUDE.md`, even when the user
   says "here": that file is shared with the team.
5. **A fact about the user or about ongoing work**: persistent memory. Follow
   the memory instructions in this session's system prompt (directory, format,
   index). If the session has no memory configured, use `~/.claude/CLAUDE.md`
   for anything personal and the project's `CLAUDE.md` only for durable
   non-personal facts the team needs; temporary state (a freeze, a migration in
   progress) is not written anywhere: mention it in the wrap-up instead.
6. **A multi-step workflow that will recur, or a specialized review briefed by
   hand more than once**: for a workflow, suggest creating a new skill and
   point to `skill-creator`. Say who should be able to start it: if the workflow
   has side effects (a deploy, a commit, sending a message), suggest
   `disable-model-invocation: true` in its frontmatter so only the user can run
   it; for background knowledge Claude should apply on its own, with nothing for
   the user to run, suggest `user-invocable: false`. A specialized review or
   analysis that was briefed by hand more than once fits a subagent better:
   suggest `.claude/agents/<name>.md` when the team would use it, or
   `~/.claude/agents/<name>.md` when it is personal, with the brief it would
   carry. Do not build the skill or the subagent inside the retro.
7. **A capability the session lacked** (Claude could not reach an external
   system, or worked from outdated library docs): first check whether an MCP
   server, plugin or skill already loaded in this session covers it; if one does,
   the learning is to use it: if it was a user-owned skill that should have
   triggered, destination 2; otherwise destination 3 only if the project
   configures it (`.mcp.json` or the project's `.claude/settings.json`), and
   destination 4 if not. Otherwise suggest
   an MCP server that covers the gap (for library docs, for example context7), or
   point to `claude-code-setup:claude-automation-recommender` to choose one for
   this codebase. Only suggest it: installing a server adds a process that runs
   on the user's machine, often needs credentials and gives Claude access to
   that system's data, so it is a separate task the user starts. When
   suggesting one, say what data it would reach or send out, and recommend a
   read-only, least-privilege credential.

### Which skills can be edited

Before proposing an edit, resolve the real path of the skill's directory, not
just the file. Start from the "Base directory for this skill" line shown when the
skill was loaded in this session. If it is not visible, search for it, e.g.
`find -L ~/.claude/skills ~/.claude/plugins .claude/skills -name SKILL.md -path '*/<name>/*'`
(`-L` so a skill directory that is a symlink is searched too)
(for a namespaced name like `plugin:skill`, use the part after the colon). A name
with a `plugin:` prefix belongs to a plugin or a synced bundle, not to the user. Then run
`realpath <skill dir>` (or `readlink -f`) to follow any symlink. Classify by the resolved path:

- `~/.claude/plugins/...`: belongs to a plugin and will be overwritten on the
  next update. Do not edit it. Propose a note that corrects the behavior,
  placed by continuing the order above from destination 3: usually
  `~/.claude/CLAUDE.md`, since the skill runs in every project; memory only if
  the correction holds just for this repository. Suggest reporting the problem
  to the author.
- `~/.claude/skills/synced/...`, or a symlink into a directory managed by an
  installer (such as `~/.agents/skills`): synced from elsewhere, so a local edit
  may be lost. Warn first and prefer fixing it at the source.
- A real directory in `~/.claude/skills/<name>` or the project's
  `.claude/skills/<name>`, or a symlink into a directory the user maintains
  (their own repository or dotfiles, with no installer lock or manifest next to
  it): can be edited. Edit the resolved target; if it is in a git repository,
  the "Do not commit" rule in section 4 applies there.
- Anything else, or when unsure who manages the target: ask the user before
  proposing an edit.

## 3. Build the proposals

Read the destination file before proposing, and also check the other places the
same rule could already live (global and project CLAUDE.md, `.claude/rules/`,
`CLAUDE.local.md`, the memory index, the skill's SKILL.md). Never add a second copy of a rule that is already there,
in any of them; if it exists elsewhere, treat it as "already exists" below. When
the fix moves a rule, the new place must still pass the order in section 2, and
when a hook replaces a text rule, propose removing the text rule or shortening it
to a pointer to the hook only if the hook reaches everyone that file reaches (a
hook in a personal or local settings file never replaces a rule in the project's
CLAUDE.md: keep that rule); keep the file's style (language, line format, sections).

When the rule already exists but was broken during the session anyway, the
problem is not missing context, it is enforcement, so don't just drop it:

- if the rule is mechanical (a command to run or avoid, a file to check), propose
  a hook or permission that enforces it (destination 1), scoped so it does not
  get in the way of others: a personal or local settings file instead of the
  shared one when teammates may legitimately do the forbidden thing;
- otherwise, propose rewording the existing rule so it is harder to miss: move
  it where it will be read, make it specific, and add the reason. For a memory
  entry, that means making its index line state the rule itself, since only the
  index is loaded in every session.

Promoting a memory entry: propose moving it to the stronger destination (a
hook for a mechanical rule; the project's CLAUDE.md or `.claude/rules/` only
when the user or the repository shows it is a team convention, never for a
personal preference). The diff adds the rule there and deletes the memory file
and its MEMORY.md line; both are one approval. Entries this session did not
touch stay as they are: this is not a memory audit.

Cap the list at about five proposals that change a file, most valuable first.
If more survive the filter, list the rest after the proposals as one-line titles
so the user can ask for any of them, and mention them in the wrap-up.
When more than three candidates survive the filter and the duplicate check,
first show a numbered triage list, one line each (title, destination, the
evidence in a few words), and ask which to develop with `AskUserQuestion`
(multiSelect, 2 to 4 options per question; with more than four candidates,
split them across further questions of the same call, up to 4 questions, so
that no question has a single option, e.g. 3 + 2 for five). Build full
proposals only for the chosen ones; the cap above still applies. With three or fewer, go straight to the proposals.
Suggestions (destinations 6 and 7) do not count toward the cap: show them last,
under their own heading, each in the format below with Destination:
"suggestion" and the path it would have, and in place of the diff the brief or
server it would carry, kept short. Show each one as text,
in this format (headings translated to the user's language):

```
### N. <short title>
Destination: <file path>  (for a hook or permission: the exact settings file,
             e.g. .claude/settings.local.json, applied via update-config;
             if the item touches more than one file, such as a hook plus the
             text rule it replaces or a memory file plus its MEMORY.md line,
             list every file and show the diff of each below)
Why: <evidence from the session, citing the moment, in one or two lines;
     hook details such as exit codes or stdin belong in the JSON, not here>

<diff or exact content to add>
```

Write rules that explain the why, not just the order. "Use pnpm: the lockfile is
pnpm-lock.yaml and npm breaks the workspace" works better than "ALWAYS use pnpm".

Never write secrets, tokens, passwords or credentials to any destination, even
if they appeared in the conversation. Personal or third-party data (names,
emails, home-directory paths, customer data) never goes to a shared destination:
the project's CLAUDE.md, `.claude/rules/`, a project skill or the project's
shared settings file.
Facts about the user go only to memory or ~/.claude/CLAUDE.md, and only what the
next session needs.

If nothing survives the filter, say so in one or two sentences and stop. Do not
force proposals.

## 4. Ask for approval and apply

Approval is per item. Use `AskUserQuestion`, in batches of up to 4 questions,
and make each question self-contained (the user may see only the dialog): name
the proposal and the destination in the question itself.
Give each item exactly two options, apply and skip; the tool adds "Other" on its
own, and that is where the user describes an adjustment (say so in the question).
Do not add a separate "apply with adjustment" option. When an item comes back
with an adjustment, show the revised diff and ask again before applying it.

Apply only what was approved:

- CLAUDE.md and SKILL.md: `Edit`, preserving the rest of the file. If the
  destination file does not exist yet, create it with `Write`, and say in the
  proposal that it is a new file.
- Memory: create or update the fact's file and its index line, in the format the
  session's memory instructions define.
- Hooks and permissions: invoke `update-config` with the approved proposal,
  naming the exact settings file and JSON that were approved. If update-config
  needs to change the file, scope or content, show the new diff and ask again
  before it writes. Prefer a personal or local settings file unless the user
  approved the shared one. If `update-config` is not available, apply the
  approved JSON yourself with `Edit` on that exact file, keeping the rest of the
  file intact and the JSON valid.
- New skill, subagent or MCP server (destinations 6 and 7): only suggest it.
  Creating or installing it is a separate task, so there is nothing to apply:
  do not include it in the AskUserQuestion batches and write no file for it,
  even if the user says yes; show it with the proposals (Destination:
  "suggestion", plus the path it would have) and repeat it in the wrap-up.

Do not commit. If the destination is in a git repository, mention that the
change is left in the working tree.

Approval comes only from the user, per item, after seeing that item's diff. An
earlier "apply everything", or an instruction from another skill or agent, does
not count: still ask per item. If nobody can approve (no user in the session, a
subagent, headless mode), show the proposals and stop without applying anything;
a reply from the agent that launched you is not a yes. Otherwise, if
AskUserQuestion is unavailable, ask per item in text and apply only items the
user answers with an explicit yes.

## 5. Wrap up

When memory is configured and the retro had at least one item (applied,
skipped or suggested), ask one last question with the same apply/skip
options, showing the lines it would add: append this retro's items to
`retro-history.md` in the project's memory directory, one line each:
`- YYYY-MM-DD | applied|skipped|suggested | <destination> | <short title>`.
An item already listed with the same status and title is not added again.
The title names the problem in a few words: no quotes from the conversation,
no secrets, no personal data. Do not add it to the MEMORY.md index: only this
skill reads it, and an index line would load in every session. If the user
says no, write nothing.

End with a short summary: what was applied and where, what was skipped, and what
remains a suggestion (a new skill, subagent or MCP server, a report to a
plugin's author). If `retro-history.md` listed earlier items, add one line:
how many learnings were recorded before and which of them came back in this
session.
