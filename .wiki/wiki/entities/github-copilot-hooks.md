---
type: entity
title: GitHub Copilot Hooks
tags:
  - github-copilot
  - hooks
  - vscode
  - cli
  - tooling
  - copilot
  - github
  - verification
  - debugging
created: '2026-12-22T20:36:22.630Z'
sources:
  - sources/tech-learning-summary.md
  - sources/testing-verification-summary.md
---
# GitHub Copilot Hooks

**GitHub Copilot hooks** are shell commands executed by the Copilot runtime at configured lifecycle events: `sessionStart`, `preToolUse`, `postToolUse`, and `agentStop`. Because they run deterministically rather than depending on a model's choice, a valid command hook is a stronger guarantee than an instruction the model may forget.

## Practical rules

- **Two `additionalContext` shapes**: Copilot CLI reads flat `{"additionalContext":"..."}`; VS Code Copilot Chat Preview expects `{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"..."}}`. Emit both in one object for cross-surface compatibility.
- **Prompt hooks are CLI-only**: `type: "prompt"` submits text as if typed by the user, but only in interactive Copilot CLI sessions. Use command hooks for cross-surface reminders.
- **Shell portability**: hooks may run under bash or PowerShell. `echo` works in both; `printf` is not native to PowerShell.

# GitHub Copilot Hooks

Copilot CLI supports lifecycle hooks (e.g. `sessionStart`) defined in `.github/hooks/*.json`, delivered either as inline `command` hooks or separate script hooks.

## Verification findings
- Debug logs from real `copilot` CLI requests showed injected context **present** even when the model self-reported `NONE` — **trust runtime logs over model self-report**.
- Running the hook command directly only proves command output; the real claim is that the runtime loads and executes the hook file, so the **deployed hook path** must be exercised.
- **Paired runs** of inline vs. script hooks both produced `NONE` in `copilot -p` self-report while logs contained the context, ruling out implementation style as the cause.

## See also

- [tech-learning.md](../sources/tech-learning-summary.md)
- [APM Agent Package Manager](apm-agent-package-manager.md)
- [Evidence Matches the Claim](../concepts/evidence-matches-the-claim.md)
- [testing-verification.md](../sources/testing-verification-summary.md)
