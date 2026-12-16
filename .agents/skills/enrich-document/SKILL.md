---
name: enrich-document
description: 'Repair an unsatisfactory document by checking its claims, resolving evidence gaps, and incorporating an independent Terra review.'
argument-hint: '[document path] [what falls short]'
disable-model-invocation: true
---

# Enrich Document

Revise the existing document into a complete, source-backed answer for its intended reader. The main agent owns the evidence, edits, and final judgment.

Work without asking the user questions. Use the instructions already provided and resolve gaps from available sources and authorized checks.

## Inspect and Resolve

1. Identify the target from the invocation, the current thread, or the active document. If the target remains ambiguous, leave candidate files unchanged and state the blocker. Read the entire saved target, including sections outside the user's example. Recover its purpose, audience, all applicable requirements, and the latest feedback. Preserve useful content and user edits.
2. Check where the document leaves the reader with a missing fact, vague wording, an unsupported inference, a contradiction, or an incomplete conclusion. Verify each material factual claim and conclusion against its source for scope, conditions, and strength. For each material conclusion, look for a counterexample or competing explanation.
3. Resolve gaps directly from authoritative sources or a small authorized check. Where sources disagree, compare their scope, date, and authority; retain any disagreement that affects the conclusion. Where evidence remains unavailable, state the exact gap, the conclusion it limits, and what evidence would settle it. Complete the supported portions.
	- Use the overall work goal to decide which details belong, and preserve the document's agreed purpose and scope. Treat a gap as a limit on the affected claim: keep the in-scope question visible and leave adjacent topics outside the document.

## Revise and Verify

4. Edit and save the document in place. Organize it around the reader's questions and keep verified facts and observations, interpretation and assumptions, and recommendations and decisions distinct. Link evidence beside the claims it supports. Replace vague wording with the relevant actor, condition, outcome, or measure. State the strongest conclusion the evidence supports, with its material limits.
	- Keep material that answers an in-scope reader question or qualifies its answer. Combine labels and sections when the distinction changes neither meaning nor action. Use direct, affirmative wording while preserving factual limits and obligations.
	- Use descriptive inline links directly to authoritative references. Keep the answer and the context needed to interpret it in the document; leave reference details at their source.
5. Re-read the saved document end to end against the feedback and sources. Check that each reader question has an answer or a bounded evidence gap, every material conclusion follows from its evidence, and the revision preserves the intended scope and format. Repair what fails before delegating review.

## Review and Close

6. Give a fresh Terra subagent the saved document, the user's requirements, and source pointers. Select Terra explicitly and instruct the reviewer to load `ponytail-review`, review read-only, and report the verdict, concrete findings with locations and consequences, the smallest fixes, and any unchecked areas. For a document, focus the review on correctness, misleading claims, missing evidence, reader usability, and unnecessary content.
7. Count the review as received when Terra provides a verdict, the scope checked, and concrete findings or an explicit statement that it found none. Retry a failed or incomplete review once when Terra is available. If a complete review is still missing, finish the main-agent checks and report independent review as pending. For a complete review, verify the findings yourself, apply supported fixes in scope, and recheck the repaired claims.
8. Finalize the document before handoff, including when the review finds no issues or remains pending.
	- For a Korean-language document, load and run `humanize-korean` once on the corrected draft. Apply its wording changes that preserve meaning, scope, and evidence. If the skill is unavailable, proofread directly and report that the skill run is pending.
	- Proofread the whole document, correct remaining issues in wording, terminology, spelling, formatting, and links, then save it. Check the entire saved document against each applicable requirement, the sources, and the supported review findings. Fix each resolvable omission, save, and repeat the full check after each revision until a pass finds no further corrections. Keep this loop within the existing scope and the single Korean polishing run.
	- Deliver the revised document as the finished result. Keep review work with the agent. For a genuine evidence or authorization blocker, finish the supported portions and state the exact limitation and its effect as a fact.
	- At handoff, summarize the substantive corrections, the independent review status, and any remaining evidence limits that affect the reader's conclusion.