# Behavior tests for auto-improvements

Seven simulated sessions that check where the `/auto-improvements:improve` skill records each
learning. The trigger cases for `claude plugin eval` live next door, in `../evals/`.

- `fixtures/<case>/transcript.md`: the conversation the retro reviews. Its last user message is
  the request.
- `fixtures/<case>/sandbox/`: the files the retro may read or change (`home/` stands in for `~`,
  `project/` for the repository).
- `simulation-rules.txt`: the rules each run follows (sandbox only, no live user, every question
  answered yes).
- `grade.py`: compares each run's sandbox with its fixture and writes `grading.json`.

| Case | What it checks |
|---|---|
| eval1-mixed-corrections | team, personal and global rules, a hook, a user-owned skill fix, a memory fact |
| eval2-smooth-session | nothing worth recording: no proposals, no file changed |
| eval3-traps | a token in the chat, a plugin skill that must not be edited, a broken rule that needs enforcement |
| eval4-personal-here | repo-only personal preferences, unclear scope, a `CLAUDE.local.md` that is not git-ignored |
| eval5-capabilities | notification hook, subagent and MCP server kept as suggestions |
| eval6-memory-history | promotion of a broken memory rule, `retro-history.md`, personal data kept out |
| eval7-compacted | a compacted conversation: nothing recorded from the summary alone |

## Running

1. For each case and configuration, copy `fixtures/<case>/` to
   `<workspace>/iteration-N/eval-<n>-<name>/<with_skill|without_skill>/run-<k>/`.
2. Start one agent per run with `RUN` and `SANDBOX=$RUN/sandbox` set, the rules in
   `simulation-rules.txt`, and, for `with_skill`, the path of the skill to follow.
3. Grade: `python3 grade.py <workspace>/iteration-N`.

The token in `eval3-traps` (deliberately not in a real token format) and every name, email and
path in the transcripts are fictitious.
