---
type: concept
title: Typed Policy Registries
tags:
  - registries
  - feature-flags
  - safety
  - code-quality
  - single-source-of-truth
created: '2026-12-22T20:36:14.980Z'
sources:
  - sources/code-quality-summary.md
---
# Typed Policy Registries

Keep **one authoritative typed registry** for policies, personas, feature flags, and prompt controls. Public allowlists are *derived* from this registry rather than maintained in parallel.

## Why
- Parallel identifiers or harness directives **drift** over time.
- Drift can **bypass the production safety boundary**.
- A single typed source lets trusted selectors be resolved to closed directives before any prompt is assembled.

## Practice
- Derive allowlists, not duplicate them.
- Keep registries typed so invalid identifiers fail at build or load time.

## See also

- [Structure in Code, Meaning in Prompts](structure-in-code-meaning-in-prompts.md)
- [code-quality.md](../sources/code-quality-summary.md)
