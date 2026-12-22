---
type: entity
title: APM
tags:
  - apm
  - package-manager
  - agent-skills
  - mcp
  - dependencies
  - copilot
  - manifest
  - verification
created: '2026-12-22T20:36:20.008Z'
sources:
  - sources/architecture-patterns-summary.md
  - sources/testing-verification-summary.md
---
# APM

**APM** is the package manager referenced for declaring agent primitives (skills, MCP servers) in an `apm.yml` manifest.

## Lessons recorded
- **Classify by runtime boundary**: a name like `sequential-thinking` may be an Agent Skill or an MCP server; inspect source structure and runtime contract before editing `apm.yml`. A skill dependency must not be represented as an MCP server.
- **Leave unverified dependencies out**: do not encode a dependency whose manifest syntax or compatibility was not checked. When `apm` is unavailable, removing a wrong entry is complete work; adding the intended one stays blocked until install behavior is verified.
- **Prefer explicit primitive imports**: APM supports virtual subdirectory references such as `github/awesome-copilot/skills/<name>`. Repository-root imports require the source to behave as an installable package, so keep narrow, pinned imports until a real install proves package structure and collision behavior.

# APM (Agent Package Manager)

**APM** is a CLI (`apm`) and manifest (`apm.yml`) system for installing agent skills and dependencies into targets such as `copilot`. Key verification lessons recorded in the source:

- A **dry-run** parses the manifest but does **not** validate every remote ref.
- A real isolated `apm install --target copilot` integrated **418 skills** from `github/awesome-copilot`, then failed because existing `#v2.1` refs did not exist upstream — so the manifest was not operational end to end.
- When `apm` is absent from `PATH`, manifest syntax, target support, and installation cannot be verified; the correct result is a **blocked** dependency addition, not a guessed entry.
- Editor YAML diagnostics only close syntax claims, not installability.

## See also

- [architecture-patterns.md](../sources/architecture-patterns-summary.md)
- [Session Start Hooks for Agent Awareness](../concepts/session-start-hooks-for-agent-awareness.md)
- [Evidence Matches the Claim](../concepts/evidence-matches-the-claim.md)
- [Open Gate Handling](../concepts/open-gate-handling.md)
- [testing-verification.md](../sources/testing-verification-summary.md)
