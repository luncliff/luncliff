---
type: concept
title: Session Start Hooks for Agent Awareness
tags:
  - agents
  - hooks
  - copilot
  - workflow
created: '2026-12-22T20:36:20.026Z'
sources:
  - sources/architecture-patterns-summary.md
---
# Session Start Hooks for Agent Awareness

Use a **`sessionStart` hook** to deliver cross-agent reminders instead of adding recurring instruction cost to `AGENTS.md`.

- Emit the shared reminder **once per session**.
- Keep the hook simple and **shell-compatible** across VS Code Copilot Chat and Copilot CLI.
- This keeps standing instructions lean while still ensuring agents receive context at the right moment.

## See also

- [architecture-patterns.md](../sources/architecture-patterns-summary.md)
