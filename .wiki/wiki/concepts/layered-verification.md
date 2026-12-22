---
type: concept
title: Layered Verification
tags:
  - testing
  - verification
  - layers
  - integration
  - evidence
created: '2026-12-22T20:36:23.766Z'
sources:
  - sources/testing-verification-summary.md
---
# Layered Verification

Evidence must be separated by **layer**, and success at one layer never implies success at the next.

- **Function tools**: tool-call emission → local execution/output → normalized source production → grounded generation → persistence.
- **External adapters**: transport tests (auth, retries, redaction) → live contract tests (provider params, payload shape) → workflow tests (data survives selection, persistence, publication).
- **Examples**: JSON parse (syntax) → schema validation (shape) → runtime model validation (app compatibility) → render check (diagrams display).

If a layer cannot be verified, **state it as unavailable** rather than upgrading a weaker check into a pass.

## See also

- [Evidence Matches the Claim](evidence-matches-the-claim.md)
- [testing-verification.md](../sources/testing-verification-summary.md)
