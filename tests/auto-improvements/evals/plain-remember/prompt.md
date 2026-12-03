---
name: plain-remember
description: A plain request to remember one preference is left to Claude Code's auto memory, so it does not start the auto-improvements:improve skill.
tags: [invocation]
plugins: ["../../../../plugins/auto-improvements"]
runs: 3
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Edit, Write, Bash]
---

Remember that I always use pnpm, never npm, in this repository.
