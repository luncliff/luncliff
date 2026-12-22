---
type: concept
title: Abstraction Discipline
tags:
  - abstraction
  - yagni
  - refactoring
  - code-quality
  - testing
created: '2026-12-22T20:36:14.987Z'
sources:
  - sources/code-quality-summary.md
---
# Abstraction Discipline

Add abstraction only when a **second implementation or proven duplication** creates a real ownership problem.

## Rules
- **Real boundaries only**: a first provider integration needs a transport client and a collector/adapter — not a factory, registry, or service hierarchy.
- **Thin public wrappers, one private helper**: shared provider work, lifecycle logging, correlation, exception propagation, and redaction live in a single private helper called by both direct and workflow-scoped entry points.
- **Flatten no-op wrappers**: if a package wrapper only mirrors constructor arguments or adds no deployment boundary, remove it and update imports, packaging metadata, tests, and docs together.
- **Narrow reusable helpers**: scripts and skills own deterministic mechanics only; data collection, model evaluation, uploads, publication, and one-off artifact variants stay explicit higher-level actions unless the public contract is intentionally expanded.
- **Delete scaffolding tests with scaffolding code**: suites importing removed harness or experiment modules by path go with that code; sibling suites covering production contracts stay.

## See also

- [code-quality.md](../sources/code-quality-summary.md)
- [architecture-patterns.md](../sources/architecture-patterns-summary.md)
- [testing-verification.md](../sources/testing-verification-summary.md)
