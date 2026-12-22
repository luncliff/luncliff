---
type: concept
title: Shallow Orchestration and Boundary Conversion
tags:
  - architecture
  - orchestration
  - adapter-pattern
  - domain-modeling
  - encapsulation
created: '2026-12-22T20:36:20.041Z'
sources:
  - sources/architecture-patterns-summary.md
---
# Shallow Orchestration and Boundary Conversion

A set of workflow-design rules for keeping public surfaces small and failure paths visible.

## Hide workflow policy until callers need it
Keep source enablement, provider selection, and acquisition-path state **inside the workflow** until a caller must choose it or a result must reproduce it. Public requests and results widen only for demonstrated consumer operations.

## Convert external data at the boundary
External payloads become **typed domain objects in the adapter** before reaching workflow, persistence, or API code. Provider-native identity and relationship data stay internal unless consumers need direct navigation or independent addressing.

## Keep orchestration shallow
The public entry method shows **lifecycle order**; private methods each own one state transition or external boundary. This keeps failure paths reviewable and testable without speculative service layers.

## See also

- [Isolation by Construction](isolation-by-construction.md)
- [architecture-patterns.md](../sources/architecture-patterns-summary.md)
