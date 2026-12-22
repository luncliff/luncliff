---
type: concept
title: Isolation by Construction
tags:
  - architecture
  - isolation
  - single-source-of-truth
  - artifacts
created: '2026-12-22T20:36:20.033Z'
sources:
  - sources/architecture-patterns-summary.md
---
# Isolation by Construction

Prefer structural separation over bookkeeping that must later be reconciled.

## Isolate artifacts by storage root
Separate experiment, debug, or test artifacts with **distinct roots** instead of filename tags inside a shared location. A separate root enforces isolation by construction and avoids extra tracking code.

## One source of truth per decision
Record a verdict, measurement, or status in **exactly one canonical place**. Dual recording creates reconciliation work; prefer per-unit files with the directory listing as the index when a manual index would drift.

## See also

- [Shallow Orchestration and Boundary Conversion](shallow-orchestration-and-boundary-conversion.md)
- [architecture-patterns.md](../sources/architecture-patterns-summary.md)
