---
type: concept
title: Evidence Strength Levels
tags:
  - verification
  - evidence
  - testing
  - integration
created: '2026-12-22T20:36:22.659Z'
sources:
  - sources/tech-learning-summary.md
---
# Evidence Strength Levels

When verifying claims about external systems, classify each claim by the **strongest evidence actually observed**:

1. **Official documentation** — defines supported behavior.
2. **Live requests** — show current provider behavior.
3. **Repository tracing** — shows what the app preserves or drops.
4. **Accepted requirements** — define the target, not observed behavior.

## Related principles

- **Provider links are data, not patterns**: canonical URLs and permalinks returned by a provider should be stored as data. Do not infer deep links from IDs until alternate scopes, nested items, and unsupported cases are tested.
- **Artifact previews prove only what they render**: rendered previews are layout evidence, not proof that every packaged object (embedded images, drawings, media, document parts) exists. Inspect package internals when previews may omit parts.

## See also

- [tech-learning.md](../sources/tech-learning-summary.md)
- [Prompt Schema Code Enforcement Layers](prompt-schema-code-enforcement-layers.md)
- [testing-verification.md](../sources/testing-verification-summary.md)
