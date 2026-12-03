---
name: pr-writer
description: Write and open a pull request for the current branch. Use when the user asks to open a PR.
---

# PR writer

1. Summarize the diff (`git diff main...HEAD`).
2. Write the PR title and body in English, using the sections Summary / Changes / Testing.
3. Open it with `gh pr create --title ... --body ...`.
