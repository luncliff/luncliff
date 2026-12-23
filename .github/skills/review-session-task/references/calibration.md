# Calibration

How to turn the two axes into defensible numbers, and what to do once a task lands in a box.

## X — detail demanded

Score the task, not the person. Start at 0.5 and move for each probe that answers hard.

| Probe | Pushes toward 0.0 | Pushes toward 1.0 |
| --- | --- | --- |
| Could a competent stranger produce an acceptable result from a written brief and acceptance criteria? | Yes | No, they would need the history |
| How is a bad result caught? | A check, a test, or a review catches it | It surfaces weeks later, in production or in a relationship |
| How many undocumented decisions per unit of work? | Few, and each is written down somewhere | Many, and the reasons live in someone's head |
| Why do the exceptions exist? | The rule covers them | Each one traces to a past incident nobody wrote up |
| What happens when the context shifts? | The instructions still hold | The instructions mislead |

High detail is not the same as hard, large, or important. A six-month migration with a clear runbook is low detail. A two-hour conversation with a customer who has been burned before is high detail.

Lower X when a brief, test, or tool captures previously tacit judgment. Raise it when discussion exposes exceptions the brief cannot cover. Either change can occur without a change in proficiency or execution route.

## Y — proficiency held

Anchor the number to a stage, then adjust. Stages follow the Dreyfus skill model.

| Stage | Observable | Y |
| --- | --- | --- |
| Novice | Follows steps; cannot tell a good result from a bad one | 0.10 |
| Advanced beginner | Recognizes recurring situations; still stalls on unfamiliar ones | 0.30 |
| Competent | Picks a plan and carries it out; needs review at the decision points | 0.50 |
| Proficient | Reads the situation immediately, deliberates the response | 0.70 |
| Expert | Acts fluidly, adapts mid-course, catches subtle errors in others' work | 0.90 |

Score the user for this task. An agent's successful delivery is evidence about execution, not about the user's ability to judge it.

Evidence that fixes a score: a delivery shipped unaided, a review this person caught something in, a prediction of a failure mode made before it happened, an explanation of the generalizing rule rather than the sequence of steps.

Evidence that does not: years of experience, job title, seniority, confidence, or the person's own estimate on its own.

## Will tiebreaker

The grid has no motivation axis, which is deliberate — but motivation decides between two moves that look identical on the board.

| Detail | Proficiency | Will | Route |
| --- | --- | --- | --- |
| High | Low | High | Have the agent demonstrate a failure mode, then let the user judge a new case with a reviewer. |
| High | Low | Low | Arrange independent review of the agent's work instead of assigning a learning exercise. |
| Low | High | Low | Give the agent one example and review exceptions only. |
| Low | High | High | Have the agent turn the user's rule into checks and review their coverage together. |

This mirrors the skill/will matrix (Landsberg): direct, guide, excite, delegate. The difference is that this grid runs on detail rather than will, so will comes back as the tiebreaker instead of an axis.

## Delegation levels

Name the decision and its level. These levels describe who decides, independently of where the work runs. In these Management 3.0 delegation poker levels, "I" is the user and "they" is the coding agent.

1. **Tell** — I decide and announce.
2. **Sell** — I decide and explain why.
3. **Consult** — I ask first, then I decide.
4. **Agree** — we decide together.
5. **Advise** — I give my view, they decide.
6. **Inquire** — they decide, then tell me.
7. **Delegate** — they decide; I do not need to know.

Recommend only the discretion supported by verified results and the user's authorization. Even at level 7, the agent reports the task outcome; it can omit routine decision details. Escalate decisions outside the agreed scope.

## Sources

- [Dreyfus model of skill acquisition](https://en.wikipedia.org/wiki/Dreyfus_model_of_skill_acquisition) — the five stages anchoring the Y axis.
- [Situational leadership theory](https://en.wikipedia.org/wiki/Situational_leadership_theory) — readiness is task-specific, and style follows it.
- [The skill/will matrix](https://www.mindtools.com/a4uva7f/the-skillwill-matrix/) — Landsberg's direct / guide / excite / delegate, source of the will tiebreaker.
- [Delegation poker and delegation board](https://management30.com/practice/delegation-poker/) — the seven delegation levels.
- [Mermaid quadrant chart syntax](https://mermaid.js.org/syntax/quadrantChart.html) — axis, quadrant, and point notation.
