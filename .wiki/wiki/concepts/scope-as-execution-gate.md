---
type: concept
title: Scope as Execution Gate
tags:
  - scope
  - authorization
  - agent-workflow
  - safety
created: '2026-12-22T20:36:17.093Z'
sources:
  - sources/work-management-summary.md
---
# Scope as Execution Gate

Ordered objectives and explicit exclusions are converted into a **gate checked before any edit**. A failed acceptance item does **not** authorize work in an excluded file or module; the correct response is to report the scoped blocker and wait for the user to expand scope.

**Related boundaries**
- *Investigation vs. implementation*: an investigation request returns verified facts, open choices, and proposal status without mutating code or documents. Implementation, document rewrites, and fresh validation runs are separate authorizations.
- *Preserve unrelated workspace changes*: never commit, discard, or manipulate edits outside the requested scope; verify intended work independently and report preserved paths.
- *Delegate only separable work*: subagents get bounded slices with a complete prompt, owned output, and a review boundary; whole-session synthesis and quick checks stay in the parent thread.

## See also

- [Frontier Interview](frontier-interview.md)
- [Verification Before Done](verification-before-done.md)
- [work-management.md](../sources/work-management-summary.md)
