---
type: entity
title: APM Agent Package Manager
tags:
  - apm
  - dependencies
  - mcp
  - agent-skills
  - reproducibility
created: '2026-12-22T20:36:22.643Z'
sources:
  - sources/tech-learning-summary.md
---
# APM (Agent Package Manager)

**APM** manages dependencies for agent primitives such as Agent Skills and MCP servers. Its manifest separates `dependencies.apm` (skills/plugins) from `dependencies.mcp` (protocol servers that must be launched), and these encode different runtime mechanisms — an MCP block should launch a server, not stand in for a skill.

## Reference syntax

- `owner/repo/path` — select one primitive from a monorepo.
- `#ref` suffix — pin a stable revision.
- Bare repository shorthand — follows the latest default branch.
- `apm.lock.yaml` — pins the resolved commit for reproducible later installs.

## Name collisions

The same name (e.g., `sequential-thinking`) can refer to both an Agent Skill (a `SKILL.md` workflow with scripts) and an MCP server package. Identify the artifact by source structure and runtime behavior before choosing a dependency path.

## See also

- [tech-learning.md](../sources/tech-learning-summary.md)
- [GitHub Copilot Hooks](github-copilot-hooks.md)
