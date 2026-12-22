---
type: source
title: architecture-patterns.md
source_path: raw/architecture-patterns.md
ingested: '2026-12-22'
created: '2026-12-22'
tags: []
---
# Architecture Patterns — Summary

This source is a compact, rewritten-in-place collection of architecture and workflow lessons organized as H3 entries. It covers three broad areas: **how retrospectives and knowledge are managed** (split retrospectives into flat purpose files in `docs/` with six accepted categories, rewrite the whole file as a current-best state rather than appending a changelog, and keep LLM Wiki ingestion a separate human-gated step via `.wiki/raw/` or **LLM Wiki: Add Source**), **how agent tooling and dependencies are declared** (use a `sessionStart` hook for one-time cross-agent reminders instead of bloating `AGENTS.md`; classify integrations by runtime boundary because a name like `sequential-thinking` can be either an Agent Skill or an MCP server; never encode unverified dependencies in `apm.yml`; prefer narrow, pinned APM primitive imports such as `github/awesome-copilot/skills/<name>` over unverified repository roots), and **general design principles** (isolate artifacts by storage root, keep one source of truth per decision, hide workflow policy until callers need it, convert external data to typed domain objects at the adapter boundary, and keep orchestration shallow with a public lifecycle method and single-responsibility private methods).

Recurring themes are **isolation by construction** (separate roots instead of tags, canonical single records instead of dual recording), **verification before encoding** (removing a wrong dependency is complete work; adding one is blocked until install behavior is proven), and **minimizing public surface** (requests and results widen only for demonstrated consumer operations; provider-native identity stays internal). Together the entries form a state statement of adopted conventions rather than a historical log.

## See also

- [APM](../entities/apm.md)
- [Purpose-Split Retrospectives](../concepts/purpose-split-retrospectives.md)
- [Session Start Hooks for Agent Awareness](../concepts/session-start-hooks-for-agent-awareness.md)
- [Isolation by Construction](../concepts/isolation-by-construction.md)
- [Shallow Orchestration and Boundary Conversion](../concepts/shallow-orchestration-and-boundary-conversion.md)
- [Writing Retrospectives](../writing/retrospectives.md)
