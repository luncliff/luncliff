---
name: structure-document
description: 'Use when reorganizing an existing document, repairing its section order or hierarchy, or separating rationale, external capabilities, current state and proposed work. Triggers: 문서 구조 정비, 목차 재구성, 정보 계층화, WHY/WHAT/HOW, As-Is/To-Be, bidirectional traceability. For structural edits, not proofreading alone or an evidence audit.'
argument-hint: '[document or active file] [reader, purpose, or structural constraint]'
---

# Structure Document

Organize the document so a reader can move from a reason to a decision, then trace the decision back to evidence and the reason it serves. Preserve the document's job. Use the questions below to decide where content belongs, not as mandatory headings.

## Recover the Reader's Question

1. Resolve the target, scope and mode from the request and current context before editing. Edit in place by default for a restructuring request. For an outline or read-only review, give only the proposed order and specific moves, if needed. If several targets remain plausible and the choice changes the work, ask which document the user means.
2. Recover the audience, reader task, document type and existing constraints. For a whole-document request, read the entire current version, including diagrams, captions and references. For a selected section, read its surrounding headings and any material it depends on; keep edits within the requested boundary and preserve user changes.
3. State the question each relevant section answers. Read the headings in order and locate where a premise arrives late, an answer repeats, or a claim's status is ambiguous. If the current structure already answers the reader's questions in order, leave it intact and explain why briefly.

## Give Each Answer One Home

Use the following order when the reader needs both context and a course of action. Narrow the scope at each step. Split mixed passages at the point where the source, subject or status changes.

- **Why: What outcome matters, and what governs it?** Establish the need, risk, decision criteria and applicable obligations. Preserve who sets each rule, its scope, exceptions, and whether it is mandatory or recommended.
- **External what: What can the reader rely on outside the subject?** Describe relevant shared services, dependencies, support, owners, conditions and limits. A provider's capability is evidence of availability, not local adoption.
- **Internal what: What is true here?** Give the local baseline with its date or version where material. Distinguish declared configuration, implemented behavior, observed use and acceptance. Name the evidence gap only where it changes a decision. A proposal belongs with future work.
- **How: What change would satisfy the criteria?** Derive the change from a specific gap. Give the intended result, responsible role when known, dependencies, observable completion evidence and the decision that follows success or failure. Keep proposed acceptance checks distinct from binding requirements.

Adapt the order to the deliverable. A reference can end at the verified baseline. A plan can link to its rationale and baseline instead of reproducing them. A procedure can lead with the trigger and immediate action. When another document owns an answer, summarize only what the reader needs here and link to its owner. Omit empty sections and preserve required templates.

## Rebuild the Reading Path

1. Move existing answers before adding text. Merge duplicates, keeping their qualifications and sources. Use the end of one section to establish the question the next section answers. Prefer concrete topic titles over labels such as WHY, WHAT, HOW or miscellaneous notes.
2. Follow the requested format and the document's conventions. In Markdown, use headings for distinct reader questions; use nesting when it shows which fact, condition or exception belongs to which answer. Number dependencies or ordered actions. Where nominal phrasing is requested or established, keep actors, conditions and obligations explicit.
3. Put authoritative links beside the claims they support. Keep diagrams with the relationships they explain. Preserve useful anchors and repair affected cross-references. When a References section is appropriate, place it last and group the sources actually used by topic or authority under H3 headings.
4. Check the owning source when a gap affects the placement, status or meaning of a claim. Preserve existing evidence and uncertainty when moving content. Leave a consequential unknown visible if the evidence cannot settle it; do not expand a structure-only edit into a general evidence audit.

## Close the Loop

For evolving work, specify what triggers reassessment, which result updates the baseline, and how to evaluate it against the original criteria. Update only the scope and date the evidence covers. Revise the description of external support only when its source changes. Carry unmet criteria into the next change with a concrete check.

Example: A recovery target explains why a restore matters. A provider documents backup support. Local configuration shows scheduled backups. A proposed restore exercise compares elapsed time and recovered data with the target. A verified result updates the tested environment's recovery status; a missed target identifies the next repair. A backup schedule alone establishes neither recovery time nor successful restoration.

## Verify Both Directions

Review the saved edit or the read-only proposal against the original and the request. Check the revised reading path for whole-document work; for a local change, check the passage, its neighbors and affected references. Repair any issue the change introduced.

- **Forward:** From each material objective, follow the relevant capability and local evidence to the answer or proposed change. Is the next decision clear? Does the document stop at the boundary of its job?
- **Reverse:** From each recommendation or completion claim, identify the observable result, the local gap it addresses, the applicable source and the purpose. Remove unsupported work or qualify its status. A planned check is not a completed result.
- **Preservation:** Compare moved passages, user edits, dates, quantities, exceptions, sources and diagrams. Verify heading hierarchy, links and incoming anchors. Render and inspect changed diagrams. Use existing repository checks for mechanical constraints.

Hand off the edited document with a short account of the new reading order, the material distinctions restored and the checks performed. Report only remaining limits that affect the reader's decision.