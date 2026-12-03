# Hook patterns for destination 1

Read this when a learning goes to destination 1 (a hook or permission). Each row
maps what happened in the session to the setting that would have prevented it.

Propose only a command the project already uses (a script in `package.json`, a
formatter with a config file in the repo, a tool the session ran successfully),
never a tool that may not be installed: the hook runs on its own in every later
session within its scope, so a wrong command fails every time. Check the
evidence in the last column before proposing. In the table, `\|` is Markdown
escaping: the matcher in settings.json is `Edit|Write`, with no backslash.

| What happened in the session | Setting | What it does | Check first |
|---|---|---|---|
| The user asked to format files after edits, or formatting had to be fixed later | `PostToolUse` hook, matcher `Edit\|Write` | Runs the project's formatter on the edited file | Formatter config: `.prettierrc*`, `[tool.ruff]` or `[tool.black]` in `pyproject.toml`, `go.mod` (gofmt), `Cargo.toml` (rustfmt) |
| Lint errors were left behind and the user pointed them out | `PostToolUse` hook, matcher `Edit\|Write` | Runs the linter with autofix on the edited file; linters print to stdout, so the hook sends the output to stderr and exits 2 on any non-zero status, so Claude sees what autofix could not fix | Linter config: `eslint.config.*`, `.eslintrc*`, `ruff.toml` |
| Type errors surfaced only later (in CI, or the user found them) | `Stop` hook, or `PostToolUse` on `Edit\|Write` only if the check took a few seconds when the session ran it | Runs the type check on the whole project with the invocation the session ran (e.g. the project's typecheck script, or `tsc --noEmit -p "$CLAUDE_PROJECT_DIR"`, `mypy`, `pyright`): a hook runs in Claude's current directory, and `node_modules/.bin` or a virtualenv is not guaranteed to be on its PATH. These tools print to stdout, so the hook sends the output to stderr and exits 2 on any non-zero status so Claude sees it. As a `Stop` hook it also exits 0 when its input has `stop_hook_active: true`, so errors Claude cannot fix do not force every reply to continue | `tsconfig.json`, `mypy.ini`, `pyrightconfig.json`, and how long the check took in the session |
| Claude said a task was done while tests were failing | `Stop` hook | Runs a fast test command each time Claude finishes a reply (every turn, not only at the end of a task); on failure it exits 2 with the output on stderr, since a plain exit 1 never reaches Claude. It exits 0 when its input has `stop_hook_active: true`, so an unfixable failure does not loop, and when git shows no change to the working tree (the Stop input lists no changed files, so this check comes from git, not from stdin) | A fast test script the session used (unit tests, not the full suite); say in the proposal that it runs after every reply |
| Claude edited a file that must not be edited by hand (`.env`, credentials, a lockfile, generated code) and the user had to undo it | Permission `deny` rule `Edit(<path>)` for a fixed path or glob (it also covers Write and NotebookEdit; `/path` anchors at the project root in the project's settings files but at `~/.claude` in `~/.claude/settings.json`); a `PreToolUse` hook on `Edit\|Write` (add `NotebookEdit` if notebooks are involved) only when the decision needs logic | Refuses the edit (a hook exits with code 2 and prints the reason on stderr, so Claude sees why). Neither reliably stops a write through `Bash`; say so in the proposal | The file or pattern exists in the repo |
| Claude ran a command the user forbids (`npm` in a pnpm repo, `git push --force`) | Permission `deny` rule, e.g. `Bash(npm *)` in a pnpm repo | Refuses commands that start with that text; it does not match the same program written another way, so it is not a security boundary | Use a deny rule only when the forbidden form is a fixed prefix. A flag that can appear anywhere (`git push --force`, `-f`, `origin main --force`) needs a `PreToolUse` hook on `Bash` that inspects `tool_input.command` and exits 2; say in the proposal which forms it covers |
| The user complained about being asked for the same safe command again and again | Permission `allow` rule, e.g. `Bash(pnpm test:unit *)` | Runs it without asking | The command is read-only or only touches local build/test output, and the prefix admits no destructive variant; for anything else, say in the proposal what the rule would let run unasked. A test or build command also runs repository code that Claude can edit, with any arguments after the prefix: say so, and propose the exact command (`Bash(pnpm test:unit)`) when the session always ran it without arguments |
| The user missed a permission prompt, or did not notice Claude was waiting for them | `Notification` hook, matcher `permission_prompt` or `idle_prompt` | Plays a sound or shows a desktop notification | The OS command exists: `afplay` or `osascript` on macOS, `notify-send` on Linux |
| Changing state had to be restated at the start of each session (the current branch's purpose, a local service's status) | `SessionStart` hook | Prints that state; the output is added to the session's context | The command is fast and read-only, and its output cannot include secrets, tokens, connection strings or environment variables (the output enters every session's context). A fact that does not change belongs in `CLAUDE.md` or memory, not here |

## Scope and cost

- A notification hook is about the user's own machine: it goes to
  `~/.claude/settings.json`.
- Any other hook goes to `~/.claude/settings.json` when the user wants it in
  every project; otherwise to the project's `.claude/settings.json` only when
  the team wants it for everyone, and to `.claude/settings.local.json` when it
  is personal to this repository.
  A `SessionStart` or `Stop` hook (including a type check or test run placed
  there) goes to the shared file only when the team explicitly asked for it,
  since there it runs on every teammate's machine, at every session start or
  after every reply.
- A `PostToolUse` hook runs after every matching edit, and a `Stop` hook after
  every reply. Keep both to fast commands, and a `PostToolUse` hook to the
  edited file (a whole-project type check only when it takes a few seconds, as
  in the table); a slow full suite is better left to CI or a command the user runs.
- For Claude to see a hook's failure, the hook exits with code 2 and writes the
  output on stderr; exit 1 only shows the user a notice.
- The hook receives the tool call as JSON on stdin (the edited file is
  `tool_input.file_path`). `update-config` writes the exact command and JSON; the
  proposal names the event, the matcher, the command and the settings file.
