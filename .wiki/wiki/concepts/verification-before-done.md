---
type: concept
title: Verification Before Done
tags:
  - verification
  - testing
  - done-criteria
  - agent-workflow
created: '2026-12-22T20:36:17.111Z'
sources:
  - sources/work-management-summary.md
---
# Verification Before Done

Define the **observed result that will close the task** before claiming it works. Different checks close different claims—artifact inspection, syntax checks, runtime checks, and remote verification are not interchangeable—so report the exact claim each check supports.

**Specific rules**
- *Validate before documenting behavior*: never document an unverified dependency as the repository's installation behavior. Run the real command in an isolated root, distinguish a successful sub-operation from overall failure, then update configuration or docs. A dry-run or source inspection must not be reported as end-to-end support.
- *Review each phase before opening the next*: close each phase with cleanup, focused verification, and review. If review finds a correctness gap, reopen the phase, add one regression case, repair, rerun, and re-review.
- *Report blocked follow-up separately*: when a correction is complete but its follow-up is blocked (e.g., unavailable tooling), report both states distinctly.

## See also

- [testing-verification.md](../sources/testing-verification-summary.md)
- [Scope as Execution Gate](scope-as-execution-gate.md)
- [work-management.md](../sources/work-management-summary.md)
