# Security policy

## Reporting a vulnerability

Report a security issue in this plugin privately, through GitHub's private vulnerability reporting:
open https://github.com/Kazap/claude-plugins/security/advisories/new, or use **Report a
vulnerability** in the **Security** tab of the repository. Do not open a public issue for it.

Say what you found, the plugin version, and the steps that show it. We answer within 7 days,
investigate every report, and publish the fix in this repository.

## Scope

The plugin ships no scripts, hooks or MCP servers: it is skill instructions that Claude follows in
your session. `/adversarial:cross-model-review` runs the external CLIs you install and authorize
(Codex CLI, Antigravity CLI, opencode); a vulnerability in those tools themselves belongs to their
makers.
