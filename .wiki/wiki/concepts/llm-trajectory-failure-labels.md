---
type: concept
title: LLM Trajectory Failure Labels
tags:
  - llm
  - evaluation
  - debugging
  - failure-analysis
  - agents
created: '2026-12-22T20:36:22.668Z'
sources:
  - sources/tech-learning-summary.md
---
# Trajectory Labels for Iterative LLM Failures

In multi-iteration LLM workflows, classify the **whole trajectory** before blaming the final stage, so the terminal error is not misread. Distinguish:

- **Early success** — correct result reached in initial iterations.
- **Recovery success** — failure followed by successful correction.
- **Late regression** — a correct state degraded in later iterations.
- **Sustained unavailable state** — a dependency or resource remained unavailable throughout.
- **Final validation failure** — the last output failed validation despite earlier progress.

These labels separate root cause from terminal symptom and improve debugging and metrics.

## See also

- [tech-learning.md](../sources/tech-learning-summary.md)
- [Evidence Strength Levels](evidence-strength-levels.md)
