---
type: concept
title: Evidence Matches the Claim
tags:
  - verification
  - evidence
  - testing
  - rigor
  - gates
created: '2026-12-22T20:36:23.775Z'
sources:
  - sources/testing-verification-summary.md
---
# Evidence Matches the Claim

A verification only closes the claim it actually exercises.

- **Syntax checks close syntax claims** — valid YAML does not prove installability.
- **Dry-runs are not installs** — only a real install validates remote refs.
- **Previews are not package internals** — verify headers, row counts, embedded media, and dimensions inside spreadsheets, docs, decks, and archives.
- **Inspection is not execution** — when unit tests are waived, still require an observed command run with named artifacts.
- **Aggregate coverage does not close module gates** — report package, feature-core, and integration coverage separately when thresholds differ.
- **Name matching is not source verification** — same-name artifacts (e.g. `sequential-thinking` MCP package vs. skill) need structure and documentation checks.

## See also

- [Layered Verification](layered-verification.md)
- [Open Gate Handling](open-gate-handling.md)
- [APM](../entities/apm.md)
- [GitHub Copilot Hooks](../entities/github-copilot-hooks.md)
