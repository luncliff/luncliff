---
type: source
title: code-quality.md
source_path: raw/code-quality.md
ingested: '2026-12-22'
created: '2026-12-22'
tags: []
---
# Code Quality — Source Summary

This source is a compact set of ten engineering guidelines focused on **code quality in LLM/agent-based systems**. The central theme is a clear division of responsibility: *prompts carry semantic and operational intent, while schemas and deterministic application code carry structural guarantees*. Several entries reinforce this — trusted selectors (secrets, tenant state, routing) must be resolved to closed directives **before** prompt assembly, mechanical facts (counts, coverage, deduplication, IDs) should be computed from runtime objects at handoff boundaries rather than reported by an LLM, and schemas should never be claimed to prove factuality, locale relevance, or citation behavior.

A second cluster of entries addresses **abstraction discipline**. Typed registries should be the single authoritative source for policies, personas, feature flags, and prompt controls, with public allowlists derived from them to avoid drift and safety-boundary bypass. First provider integrations should consist of only a transport client and an adapter — factories, registries, and service hierarchies are deferred until a second implementation or proven duplication creates a real ownership problem. Shared function-tool mechanics (lifecycle logging, correlation, exception propagation, redaction) belong in one private helper behind thin public wrappers, and package wrappers that add no deployment boundary should be flattened.

The remaining entries cover **maintainability hygiene**: brittle lexical style gates (substring bans, sentence-ending checks, clause-shape scores) should be replaced by evaluator criteria or human review; scaffolding test suites should be deleted along with the scaffold code they import, while production-contract suites remain; and reusable helpers/scripts should own deterministic mechanics only, leaving data collection, evaluation, uploads, and publication as explicit higher-level actions.

## See also

- [Structure in Code, Meaning in Prompts](../concepts/structure-in-code-meaning-in-prompts.md)
- [Typed Policy Registries](../concepts/typed-policy-registries.md)
- [Abstraction Discipline](../concepts/abstraction-discipline.md)
- [architecture-patterns.md](architecture-patterns-summary.md)
- [testing-verification.md](testing-verification-summary.md)
