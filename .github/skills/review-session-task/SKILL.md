---
name: review-session-task
description: 'Review main and supporting tasks as a session evolves. Use to identify necessary side work, decide what the user needs to study before execution, choose what to do here or delegate to another agent, or rebalance a portfolio. Assess task detail and user proficiency separately using evidence from the conversation.'
---

# Review Session Task

The user sets the purpose, reserves decisions, and accepts the result. Take initiative within that scope. A strategy-only request ends with a recommendation. When execution is authorized, carry out the main task and the supporting work it requires without waiting for separate prompts.

Identify the goal, acceptance criteria, and supporting tasks first. For each piece of work, decide **what needs study before execution** and **where execution happens**. Neither decision binds the whole session.

## Axes

| Axis | Question it answers | Low end (0.0) | High end (1.0) |
| --- | --- | --- | --- |
| X — detail demanded | How much of the outcome rides on fine-grained, context-specific judgment that a written brief cannot carry? | A brief plus acceptance criteria is enough for a competent stranger | Correctness depends on tacit history and decisions made on the spot |
| Y — proficiency held | Can the user judge the result independently? | Cannot predict the failure modes | Can deliver unaided and catch subtle errors in the agent's work |

Infer what the user knows from this conversation. Separate **missing facts** from **proficiency**: an expert may ask about a local exception yet predict exactly how it could break the system. Cite the observation behind each score. Mark missing evidence as unknown and ask only if it changes the next decision. See [calibration](./references/calibration.md) for scoring probes and anchors.

## Boxes

Match each main or supporting task to a box using both axes. The box suggests the first move for that task, not a mode for the whole session.

| Box | Position | User manages | Agent executes | Exit condition |
| --- | --- | --- | --- | --- |
| **Owning** (담당업무) | high detail, high proficiency | Make context-sensitive decisions | Implement them in this session and check exceptions | The result passes the agreed checks |
| **Learning** (학습업무) | high detail, low proficiency | Practice a decision before execution | Demonstrate a trade-off and offer a contrasting case | The user independently spots the failure in the new case |
| **Teaching** (교육업무) | low detail, high proficiency | Explain the rule and review exceptions | Test the user's rule against a counterexample before execution | The user and agent agree on the rule and its limits |
| **Delegating** (위임업무) | low detail, low proficiency | Set acceptance criteria and decision limits | Assign bounded work to another agent and verify its result | Independent checks pass and the user accepts the result |

After Learning or Teaching, choose Owning or Delegating for execution. Reassess the box only when evidence about detail or proficiency changes.

## Before execution: Learning and Teaching

When the user needs to study part of the task, state the immediate focus and why it matters: "We're focusing on midnight boundaries so we can decide which day owns an event." Go as deep as the decision requires.

As questions and answers expose assumptions, keep a running account in the session of confirmed facts, lessons, and open questions. Connect each to the user's purpose: what does it change about the goal, constraints, or acceptance checks?

When the user can settle the decision, summarize the revised task and move on. If discussion uncovers a harder problem, reassess the affected work before starting it. Confirm material scope changes with the user. If the user prefers delivery over practice, use the [will tiebreaker](./references/calibration.md#will-tiebreaker).

## Execution: Owning and Delegating

Identify dependencies, likely failures, and evidence needed for acceptance. Look for supporting work the user did not spell out: reproduce a failure, compare alternatives with a small experiment, or derive a regression check from a counterexample. Prioritize work that could change the approach.

- **Owning** (담당업무): Do the work in the current session. Keep it here when it depends on live discussion, shares context with the next decision, or costs less to complete than to hand off.
- **Delegating** (위임업무): Assign a bounded task to a subagent or a separate agent task when permitted and useful. Check that the recipient has the access and context to deliver. Supply the goal, constraints, decision limits, and required evidence. Verify and integrate the result in this session.

For example, own the date-filter change while a separate agent checks how other consumers interpret midnight. If no handoff is available, perform the check here and report it as owned.

The user's [decision authority](./references/calibration.md#delegation-levels) applies on either route. Report the outcome against each acceptance criterion, link the work and checks, and flag unresolved decisions or unverified results.

## Strategy reviews and portfolios

For a strategy review, plot supported scores from 0.0 to 1.0. Read the quadrants as suggested starting points, not assignments. For each task, name the current focus, the decision or check that ends it, and the proposed execution route. List unscored tasks separately with the evidence needed. For a portfolio, look for opportunities to build judgment or reduce supervision.

```mermaid
quadrantChart
    title Task Strategy - <scope/task>
    x-axis Compressible detail --> Irreducible detail
    y-axis Below the bar --> Above the bar
    quadrant-1 Owning - Decide
    quadrant-2 Teaching - Share
    quadrant-3 Delegating - Scale
    quadrant-4 Learning - Grow
    Task name: [0.80, 0.75]
```

Mermaid maps `quadrant-1` to top-right and counts counter-clockwise. Keep additional colons out of point labels (besides the required `label: [x, y]` separator); `Foo: bar: [0.2, 0.8]` will break parsing. Add `radius: 12` to the one or two tasks that carry the most weight so the chart shows stakes, not just position.

## Portfolio shapes

| Shape | What it reveals | Move |
| --- | --- | --- |
| Mostly Owning | Repeated decisions may block the agent. | Capture one recurring decision in a brief or test. |
| Mostly Learning | Several tasks need independent review. | Prioritize one judgment to practice with a reviewer. |
| Mostly Teaching | The user may be repeating instructions. | Turn a recurring rule into a reusable check. |
| Mostly Delegating | Acceptance depends heavily on checks. | Sample one result for failures the checks miss. |
| Spread across all four | The user needs different review routines. | Check which tasks still need their current level of supervision. |
