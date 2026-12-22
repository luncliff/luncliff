---
type: concept
title: Frontier Interview
tags:
  - decision-making
  - requirements
  - agent-workflow
  - communication
created: '2026-12-22T20:36:17.083Z'
sources:
  - sources/work-management-summary.md
---
# Frontier Interview

A technique for resolving **coupled design decisions**: instead of asking one open-ended question, present the current *decidable frontier*—the set of interdependent choices that can be settled now—each with a recommended answer. Wait for the user to correct any recommendation, then recompute the frontier and repeat.

**Why it works**
- Converges faster than serial open questions.
- Keeps each round anchored to an already-settled goal.
- Pairs naturally with the *material questions* rule: read code, docs, and tool-owned sources first, show the observed conflict behind each question, and proceed with stated defaults when the answer would not change the work.

## See also

- [Scope as Execution Gate](scope-as-execution-gate.md)
- [work-management.md](../sources/work-management-summary.md)
