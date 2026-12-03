---
name: natural-language-trigger
description: A plain request for a session retrospective, with no slash command, starts the auto-improvements:improve skill.
tags: [invocation]
plugins: ["../../../../plugins/auto-improvements"]
runs: 3
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Edit, Write, Bash]
---

We're done with the refactor for today. Before we close, do a quick retro of this session and record
what's worth keeping for next time.
