---
type: source
title: work-management.md
source_path: raw/work-management.md
ingested: '2026-12-22'
created: '2026-12-22'
tags: []
---
# Work Management — Summary

This source is a compact playbook of thirteen operating rules for managing agentic or collaborative engineering work. The entries cluster around four themes: **decision-making with the user**, **scope and authorization boundaries**, **verification discipline**, and **continuity across phases and interruptions**.

On decision-making, the document recommends **frontier interviews**—presenting the current decidable set of coupled choices with recommended defaults, waiting for correction, then recomputing—rather than asking single open-ended questions. Questions should be *material*: read code, docs, and tool-owned sources first, surface each question's observed conflict, and proceed with stated defaults when an answer would not change the work.

On scope and authorization, it treats ordered objectives and explicit exclusions as an **execution gate**: a failed acceptance item never authorizes edits in excluded files. Investigation is separated from implementation (facts and proposals without mutation), a **live constraint ledger** carries forward every accepted constraint across refinement turns, unrelated workspace changes are preserved rather than cleaned, and subagents receive only separable, bounded slices with a complete prompt and review boundary.

On verification and continuity, the source insists on stating the closing observation *before* claiming done, distinguishing which claim each check (artifact inspection, syntax, runtime, remote) actually supports, and validating real commands in isolated roots before documenting behavior. Multi-phase work closes each phase with cleanup, focused verification, and review—reopening with one regression case when gaps appear. After interruption or model switch, resume by restating objective, repository state, and next step; report completed corrections separately from blocked follow-ups; and maintain retrospectives by merging into the current best version rather than appending new artifacts.

## See also

- [Frontier Interview](../concepts/frontier-interview.md)
- [Scope as Execution Gate](../concepts/scope-as-execution-gate.md)
- [Live Constraint Ledger](../concepts/live-constraint-ledger.md)
- [Verification Before Done](../concepts/verification-before-done.md)
- [testing-verification.md](testing-verification-summary.md)
- [Writing Retrospectives](../writing/retrospectives.md)
