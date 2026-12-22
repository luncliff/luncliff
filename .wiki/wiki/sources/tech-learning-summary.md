---
type: source
title: tech-learning.md
source_path: raw/tech-learning.md
ingested: '2026-12-22'
created: '2026-12-22'
tags: []
---
# Tech Learning — Summary

This source is a log of concise technical learnings centered on **GitHub Copilot hooks**, **APM (Agent Package Manager) dependency resolution**, and **evidence discipline when working with LLM-driven workflows**. The Copilot hook entries establish that hooks are shell commands executed by the runtime at lifecycle events (`sessionStart`, `preToolUse`, `postToolUse`, `agentStop`), making them stronger guarantees than model instructions. Key operational details include emitting both the flat `additionalContext` shape (Copilot CLI) and the nested `hookSpecificOutput` shape (VS Code Copilot Chat Preview) in one object, recognizing that `type: "prompt"` hooks are CLI-only, and keeping hook commands shell-portable (prefer `echo` over `printf` because PowerShell lacks native `printf`).

The APM entries warn that identical names (e.g., `sequential-thinking`) can refer to different artifacts — an Agent Skill defined by a `SKILL.md` workflow versus an MCP server package — and that `dependencies.apm` and `dependencies.mcp` encode different runtime mechanisms. Reference syntax matters: `owner/repo/path` scopes a single primitive inside a monorepo, `#ref` pins a revision, and bare repo shorthand tracks the default branch while `apm.lock.yaml` pins resolved commits for reproducibility.

The remaining entries articulate principles of **evidence and verification**: prompts express intent, schemas enforce shape, and deterministic code enforces mechanical guarantees, with none substituting for the others. External evidence has strength levels (official docs > live requests > repository tracing > accepted requirements as target), provider-returned URLs should be treated as data rather than patterns to infer from, multi-iteration LLM failures should be classified by whole-trajectory labels (early success, recovery success, late regression, sustained unavailable, final validation failure), and rendered previews prove only layout, not the presence of every embedded package part.

## See also

- [GitHub Copilot Hooks](../entities/github-copilot-hooks.md)
- [APM Agent Package Manager](../entities/apm-agent-package-manager.md)
- [Prompt Schema Code Enforcement Layers](../concepts/prompt-schema-code-enforcement-layers.md)
- [Evidence Strength Levels](../concepts/evidence-strength-levels.md)
- [LLM Trajectory Failure Labels](../concepts/llm-trajectory-failure-labels.md)
- [testing-verification.md](testing-verification-summary.md)
