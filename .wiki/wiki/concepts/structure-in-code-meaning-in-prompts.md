---
type: concept
title: 'Structure in Code, Meaning in Prompts'
tags:
  - llm
  - prompt-engineering
  - code-quality
  - validation
  - boundaries
created: '2026-12-22T20:36:14.969Z'
sources:
  - sources/code-quality-summary.md
---
# Structure in Code, Meaning in Prompts

A design principle for LLM-integrated systems: **prompts express semantic and operational intent; schemas and deterministic code enforce structural guarantees.**

## Guidelines
- Resolve secrets, tenant state, trusted routing, and raw user-facing selectors to **closed directives before prompt assembly**; keep them in local context or typed policy registries.
- Validate tool-output **shape, semantics, and redaction** in application code, not in the prompt.
- Compute mechanical facts — counts, coverage, deduplication, schema shape, IDs — from runtime objects **at the handoff boundary**; never ask the model to report them.
- Do not claim a schema proves factuality, locale relevance, or citation behavior; do not make prompts responsible for mechanical shape checks.

## Related
- Tone, register, and house style belong in **evaluator instructions or human review**, not deterministic lexical marker modules, which become unmaintainable as agent types or editorial direction change.

## See also

- [Typed Policy Registries](typed-policy-registries.md)
- [code-quality.md](../sources/code-quality-summary.md)
