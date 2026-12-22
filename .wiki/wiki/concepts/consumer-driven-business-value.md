---
type: concept
title: Consumer-Driven Business Value
tags:
  - business-value
  - api-design
  - readiness
  - requirements
  - decision-criteria
created: '2026-12-22T20:36:16.849Z'
sources:
  - sources/business-value-summary.md
---
# Consumer-Driven Business Value

A value test for engineering decisions: a change has business value only when it unlocks a **concrete consumer operation** or proves a **capability actually sold to consumers**.

## Applications
- **Public fields**: add identifiers, roles, policy snapshots, or provenance only when they enable navigation, tracking, mutation, or reproduction; let existing indexes, canonical arrays, and composite joins serve first.
- **Readiness probes**: a service promising upstream retrieval must probe upstream retrieval, not just process liveness, because a live process can still fail the product contract.
- **Dependency updates**: judge by end-to-end installability (e.g. a successful `apm install --target copilot` run), not by a valid-looking manifest or newer upstream source.
- **Research vs. requirements**: capability, absence, migration cost, and unresolved validation remain research until the user accepts the requirement and the consumer need is demonstrated.

## See also

- [business-value.md](../sources/business-value-summary.md)
- [Source-Aligned Contracts](source-aligned-contracts.md)
- [Review-Schema-First Evaluation](review-schema-first-evaluation.md)
