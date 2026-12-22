---
type: concept
title: Purpose-Split Retrospectives
tags:
  - retrospectives
  - documentation
  - knowledge-management
  - workflow
created: '2026-12-22T20:36:20.019Z'
sources:
  - sources/architecture-patterns-summary.md
---
# Purpose-Split Retrospectives

Retrospectives are kept as **flat purpose files in `docs/`** rather than a single session log or role-based archive. Accepted categories: `tech-learning`, `business-value`, `code-quality`, `testing-verification`, `architecture-patterns`, and `work-management`. A new category is added only when a durable lesson has no honest fit.

## Rewrite the current best version
Each update **rewrites the whole target file** instead of appending dated notes. Headings stay at H3, entries stay compact, and overlapping lessons are merged so the file reads as a state statement, not a changelog.

## Human-gated ingestion
The retrospective skill writes only inside `docs/`. Promotion into the LLM Wiki is a separate human action (via `.wiki/raw/` or **LLM Wiki: Add Source**) so notes are reviewed before becoming long-lived retrieval material.

## See also

- [Writing Retrospectives](../writing/retrospectives.md)
- [architecture-patterns.md](../sources/architecture-patterns-summary.md)
