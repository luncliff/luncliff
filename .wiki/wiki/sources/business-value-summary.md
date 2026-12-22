---
type: source
title: business-value.md
source_path: raw/business-value.md
ingested: '2026-12-22'
created: '2026-12-22'
tags: []
---
# Business Value — Summary

This source is a set of ten principle-style entries that define **business value** in software and documentation work as *demonstrated consumer usefulness* rather than plausibility, completeness, or activity. The recurring test is: does a change unlock a concrete consumer operation, prove a sold capability, or produce a verifiably working outcome? Examples include adding public response fields only when a consumer operation needs them, writing readiness probes that exercise the promised upstream capability (not just process liveness), and judging an APM dependency update by whether `apm install --target copilot` actually succeeds rather than by a valid-looking manifest.

Several entries address **contract design and trust**: public interfaces backed by external providers should reuse observed provider vocabulary and expose provider-resolved URLs instead of inventing abstractions; research findings (capability, absence, migration cost, unresolved validation) must stay distinct from accepted requirements; and a user correction to one example should be generalised into a contract rule applied across all sibling fields and sections.

A second cluster concerns **evaluation workflow economics**: lock the review schema (headers, row set, image treatment, decision fields) before paid model calls or publication; treat judge-model results as decision support with per-axis reporting and metric-gaming falsifiers rather than an automated verdict; and place artifacts by audience and lifetime (raw reproducible outputs with evaluation data, durable reports with maintained docs). Finally, documentation guidance favours task-oriented guides—compact diagram, schema-valid example, simple code—over background prose, with proposal-only material kept out of current-use guides.

## See also

- [Consumer-Driven Business Value](../concepts/consumer-driven-business-value.md)
- [Source-Aligned Contracts](../concepts/source-aligned-contracts.md)
- [Review-Schema-First Evaluation](../concepts/review-schema-first-evaluation.md)
- [Task-Oriented Guides](../concepts/task-oriented-guides.md)
- [architecture-patterns.md](architecture-patterns-summary.md)
