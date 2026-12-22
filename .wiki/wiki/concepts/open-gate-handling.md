---
type: concept
title: Open Gate Handling
tags:
  - gates
  - blocked
  - quota
  - windows
  - utf-8
  - verification
created: '2026-12-22T20:36:23.784Z'
sources:
  - sources/testing-verification-summary.md
---
# Open Gate Handling

When a required verification gate **cannot be run**, keep it explicitly open instead of inferring a pass.

- **Quota blocks**: stop consuming retries, run non-consuming checks, preserve the gate as open, and record the recovery command. Prior live results count as supporting evidence only if touched source and tests are unchanged.
- **Missing tooling** (e.g. `apm` not on `PATH`): record a blocked step, not a guessed result.
- **Windows decoding failures**: classify `CP949` / `UnicodeDecodeError` output as a decoding failure, re-run log inspection with UTF-8 output before treating it as the workflow result.

## See also

- [Evidence Matches the Claim](evidence-matches-the-claim.md)
- [APM](../entities/apm.md)
