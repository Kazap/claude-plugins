---
name: direct-hook-request
description: A direct request for one specific hook is configuration work, not a retrospective, so it does not start the auto-improvements:improve skill.
tags: [invocation]
plugins: ["../../../../plugins/auto-improvements"]
runs: 3
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Edit, Write, Bash]
---

Add a hook to this project that runs `pnpm eslint --fix` on every .ts file right after you edit it.
