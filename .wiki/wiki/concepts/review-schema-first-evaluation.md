---
type: concept
title: Review-Schema-First Evaluation
tags:
  - evaluation
  - llm-judge
  - workflow
  - artifacts
  - cost-control
created: '2026-12-22T20:36:16.874Z'
sources:
  - sources/business-value-summary.md
---
# Review-Schema-First Evaluation

A workflow discipline for costly or irreversible evaluation work (paid model calls, uploads, publication).

## Principles
- **Lock the schema first**: headers, row set, image treatment, and decision fields are fixed before expensive steps; cheap inspection artifacts let the user approve the review form early.
- **Judge models inform, not decide**: report per-axis results plus metric-gaming falsifiers, then leave the verdict to the user. The value is decision support, not an automated pass/fail gate posing as product judgment.
- **Artifact location follows audience and lifetime**: raw reproducible outputs live with evaluation data; durable reviewer-facing reports live with maintained documentation; ambiguous cases follow explicit user direction before commit.

## See also

- [business-value.md](../sources/business-value-summary.md)
- [Consumer-Driven Business Value](consumer-driven-business-value.md)
