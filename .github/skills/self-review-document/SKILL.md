---
name: self-review-document
description: 'Use after writing or revising technical documentation, before handoff. Resolve questions from primary sources, correct delegated checks, distracting negatives and false balance in place, then verify the saved document.'
argument-hint: 'Document path; defaults to the document just written or updated'
---

# Self-Review Document

Finish the supplied document or the one just written. The reader should find the answer, its basis and any condition that changes it in the document itself. Investigate, edit the affected passages in place within the agreed scope and verify the saved result. For an explicitly read-only review, perform the same investigation and give exact replacements with their supporting evidence, leaving the file untouched.

## Establish What the Reader Needs

- Recover the reader, purpose, format and cumulative requirements from the request and feedback. Compare the revision with the prior text. Preserve useful explanations and user edits. Ask before changing the deliverable.
- Check the nearest existing document and the links readers follow. Prefer the document that owns the subject. A new document needs a distinct reader question; each frontmatter field needs a retrieval, interpretation, provenance or maintenance use.
- Read each section in context. Identify the question its heading promises to answer and locate the sentence that answers it. A reference states what applies, a procedure gives the action and observable result, and a decision explains the choice against the stated criteria. Repair missing answers even in fluent prose.

## Resolve the Question Yourself

1. Turn each consequential uncertainty into a specific question. Identify the evidence that would settle it. Open the owning source, follow relevant references and run the smallest authorized read-only check. For internal guidance, use the original on the correct site through an authorized connector.
2. Check that the evidence covers the same subject, version, environment and time. Resolve conflicts using the source that governs the claim. A policy can establish permission; a run record can establish what happened. Link the evidence beside the answer. Preserve dates, quantities, exceptions and the strength of the claim.
3. If the first check is inconclusive, pursue another available source that could settle the question. Complete the supported parts. Include a remaining gap only when it changes the answer, naming exactly what the evidence covers. Ask the user only for a decision, input or authorization they alone can supply that blocks completion.

## Repair the Passage

Judge the function of the wording in any language, including headings, table cells and terse notes. Read the surrounding sentences with the suspect text removed. If the answer, evidence and necessary qualifications survive, delete the filler. If a fact is missing, establish it before rewriting.

### Take back the review work

Treat "please verify", "subject to confirmation", "review needed" and "distinguish X from Y" as possible unfinished work. Resolve the question and write the result where the prompt appeared. Keep a reader action only if the requested workflow or an authoritative requirement assigns it to that reader. Give the trigger and the criterion for success.

Example: "Check whether the retry succeeded." If the API defines `200` as success and the retry log records `200` at 14:03, write "The retry succeeded at 14:03 (response code `200`)."

### Restore the narrative

Look for denials of claims nobody made, "not just X but also Y" and strings of disclaimers. Continue from the preceding subject with the event, condition or effect the reader needs. Describe what a check covered. Mention an exclusion only when it changes the conclusion. Preserve failures, prohibitions, risks, quotations and exact literals.

Example: "The worker does not start merely because a file exists." If the handler starts the worker on upload completion, write "When the upload finishes, the handler starts the worker." Keep a documented limit such as "The worker does not retry failed uploads" when it affects recovery.

### Give the evidence its weight

Look for symmetric lists of possibilities, generic trade-offs and "it depends" endings. Apply the stated criterion to the evidence. Lead with the supported finding or requested recommendation and its reason. Retain alternatives when a concrete condition changes the outcome. Preserve requested inventories and genuine uncertainty; omit speculative counterpoints added for balance.

Example: "Both plans have advantages." If two plans retain logs for 7 and 90 days and the requirement is at least 30 days, write "Only the 90-day plan meets the 30-day minimum. The other plan retains logs for 7 days."

## Verify Before Handoff

- Reopen the saved revision. Answer the reader's original question using only the document. Follow each remaining request for action to a real reader responsibility. Check that the summary, body and conclusion agree and that each transition still makes sense.
- Compare the diff with the request, prior text and sources. Trace details introduced during rewriting, including names, units, causes, promises and obligations, back to evidence. Remove unsupported additions.
- Verify changed links, anchors and formatting. Render changed diagrams and inspect relationships, labels and collisions.
- Repair failed checks in place and repeat them. Apply the same editorial checks to the handoff. Report the path, material corrections and checks actually performed. Mention only limits that affect the outcome. Count a review cycle only after completing the review and verifying its corrections.
