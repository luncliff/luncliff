---
type: concept
title: Prompt Schema Code Enforcement Layers
tags:
  - llm
  - verification
  - schemas
  - prompting
  - design-principles
created: '2026-12-22T20:36:22.652Z'
sources:
  - sources/tech-learning-summary.md
---
# Prompt, Schema, and Code Enforce Different Things

In LLM-driven systems, three layers provide distinct guarantees:

- **Prompts** express *intent*.
- **Schemas** enforce *shape* (structure, types).
- **Deterministic code** enforces *mechanical guarantees* (runtime behavior, invariants).

None substitutes for the others: schema validity does not prove factuality, and prompt wording does not prove runtime structure. Design verification so each claim is checked at the layer that can actually enforce it.

## See also

- [tech-learning.md](../sources/tech-learning-summary.md)
- [Evidence Strength Levels](evidence-strength-levels.md)
- [testing-verification.md](../sources/testing-verification-summary.md)
