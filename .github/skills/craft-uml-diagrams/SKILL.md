---
name: craft-uml-diagrams
description: "Craft and verify Mermaid diagrams for technical explanations in responses and Markdown. Use for UML, requirements, system architecture, service interactions, lifecycles, data models, or requested Mermaid views. Select the notation for the relationship and the target renderer."
---

# Craft UML Diagrams

Use Mermaid to make a technical claim visible. Keep the user's section order, requested notation, level of detail, and terms.

## Diagram selection index

Start with the shape of the source data and the relationship the reader needs to see. Follow the diagram name to its reference file, then check support for the declaration on the target renderer. This index covers the 33 diagram families and 40 declarations exercised in the Mermaid 12.4.1 catalog. C4 and Railroad each include several declarations. Individual hosts may support a subset.

Each file under `references/diagrams/` matches one Mermaid declaration by filename. If you already know the declaration, scan the directory by filename with the file tools or run `rg --files references/diagrams` from the skill directory. Match the exact filename, including case and any `-beta` suffix. Read the selected diagram file and open its shared links when they apply.

[Architecture](#architecture-and-boundaries) / [Protocols and workflows](#protocols-and-workflows) / [Strategy and diagnosis](#strategy-and-diagnosis) / [Quantities and sets](#quantities-and-sets) / [Delivery](#delivery-and-history) / [Core engineering views](#core-engineering-views)

### Architecture and boundaries

| Source data or relationship | Diagram and reference | Mermaid declaration |
| --- | --- | --- |
| Cloud resources, logical groups, ports, and resource connections | [Architecture](references/diagrams/architecture-beta.md) | `architecture-beta` |
| People, the system in scope, and neighboring systems | [C4 Context](references/diagrams/C4Context.md) | `C4Context` |
| Applications, workers, and data stores inside one system | [C4 Container](references/diagrams/C4Container.md) | `C4Container` |
| Components and dependencies inside one container | [C4 Component](references/diagrams/C4Component.md) | `C4Component` |
| Numbered interactions among components or containers in one scenario | [C4 Dynamic](references/diagrams/C4Dynamic.md) | `C4Dynamic` |
| Instances placed in environments, regions, clusters, or hosts | [C4 Deployment](references/diagrams/C4Deployment.md) | `C4Deployment` |
| Actors, system capabilities, and include or extend relationships | [Use Case](references/diagrams/usecase-beta.md) | `usecase-beta` |
| Components with manually placed rows, columns, and spans | [Block](references/diagrams/block.md) | `block` |
| File paths or other named items in a parent-child hierarchy | [TreeView](references/diagrams/treeView-beta.md) | `treeView-beta` |

### Protocols and workflows

| Source data or relationship | Diagram and reference | Mermaid declaration |
| --- | --- | --- |
| Wire fields with fixed or documented inclusive bit ranges | [Packet](references/diagrams/packet.md) | `packet` |
| Grammar rules for a CLI or language written in EBNF | [Railroad EBNF](references/diagrams/railroad-ebnf-beta.md) | `railroad-ebnf-beta` |
| Protocol grammar with ABNF repetition and alternatives | [Railroad ABNF](references/diagrams/railroad-abnf-beta.md) | `railroad-abnf-beta` |
| Parsing expression grammar with ordered alternatives | [Railroad PEG](references/diagrams/railroad-peg-beta.md) | `railroad-peg-beta` |
| Explicit grammar layout built from Railroad node constructors | [Railroad DSL](references/diagrams/railroad-beta.md) | `railroad-beta` |
| UI, commands, events, processors, and read models arranged by timeframe | [Event Modeling](references/diagrams/eventmodeling.md) | `eventmodeling` |
| Agent tasks, tool calls, evidence, decisions, and approval paths | [Agentflow](references/diagrams/agentflow.md) | `agentflow` |
| Process steps assigned to teams, roles, or systems, with handoffs | [Swimlane](references/diagrams/swimlane-beta.md) | `swimlane-beta` |
| Code-shaped interactions with nested calls, exceptions, and cleanup | [ZenUML](references/diagrams/zenuml.md) | `zenuml` |

### Strategy and diagnosis

| Source data or relationship | Diagram and reference | Mermaid declaration |
| --- | --- | --- |
| User need, value-chain dependencies, visibility, and market evolution | [Wardley Map](references/diagrams/wardley-beta.md) | `wardley-beta` |
| Situations classified by domain, with changes in response strategy | [Cynefin](references/diagrams/cynefin-beta.md) | `cynefin-beta` |
| One observed effect and grouped candidate causes | [Ishikawa](references/diagrams/ishikawa-beta.md) | `ishikawa-beta` |
| Tasks by stage, participant, and qualitative experience score | [User Journey](references/diagrams/journey.md) | `journey` |
| Ideas or topics organized into nested categories | [Mindmap](references/diagrams/mindmap.md) | `mindmap` |

### Quantities and sets

| Source data or relationship | Diagram and reference | Mermaid declaration |
| --- | --- | --- |
| Directed quantities splitting or merging between stages | [Sankey](references/diagrams/sankey.md) | `sankey` |
| Numeric observations indexed by time, category, or a numeric axis | [XY Chart](references/diagrams/xychart.md) | `xychart` |
| Hierarchical quantities with additive leaf values | [Treemap](references/diagrams/treemap-beta.md) | `treemap-beta` |
| Scores for several options across the same dimensions | [Radar](references/diagrams/radar-beta.md) | `radar-beta` |
| Items placed on two independent normalized axes | [Quadrant](references/diagrams/quadrantChart.md) | `quadrantChart` |
| Membership in sets and their overlap | [Venn](references/diagrams/venn-beta.md) | `venn-beta` |
| Mutually exclusive categories that partition a single total | [Pie](references/diagrams/pie.md) | `pie` |

### Delivery and history

| Source data or relationship | Diagram and reference | Mermaid declaration |
| --- | --- | --- |
| Dated tasks, durations, dependencies, and milestones | [Gantt](references/diagrams/gantt.md) | `gantt` |
| Cards grouped by current workflow status, assignee, or priority | [Kanban](references/diagrams/kanban.md) | `kanban` |
| Historical events or milestones in chronological order | [Timeline](references/diagrams/timeline.md) | `timeline` |
| Branch, commit, merge, and tag ancestry | [GitGraph](references/diagrams/gitGraph.md) | `gitGraph` |

### Core engineering views

| Source data or relationship | Diagram and reference | Mermaid declaration |
| --- | --- | --- |
| Requirements, satisfying elements, and verification evidence | [Requirement](references/diagrams/requirementDiagram.md) | `requirementDiagram` |
| Types, interfaces, operations, ownership, and logical dependencies | [Class](references/diagrams/classDiagram.md) | `classDiagram` |
| Calls, returns, asynchronous messages, retries, and failures across participants | [Sequence](references/diagrams/sequenceDiagram.md) | `sequenceDiagram` |
| Entity states, triggering events, guards, and outcomes | [State](references/diagrams/stateDiagram-v2.md) | `stateDiagram-v2` |
| Persisted entities, keys, nullability, and cardinalities | [Entity Relationship](references/diagrams/erDiagram.md) | `erDiagram` |
| A requested procedural view with steps, decisions, and branches | [Flowchart](references/diagrams/flowchart.md) | `flowchart` |

Class, Sequence, and State are UML views. Requirement uses SysML-style traceability. ER, Architecture, C4, and operational views have their own semantics. Reserve `flowchart` and its `graph` alias for explicitly requested flowcharts, notation comparisons, or catalogs. Use Sequence for ordinary interactions, State for lifecycles, and Class for component contracts. Grid Layout is a [layout option](https://mermaid.js.org/syntax/grid-layout.html).

## Author the views

1. Identify the question each section answers, the requested destination, and the best available evidence. Prefer contracts, schemas, code, tests, and existing diagrams. Mark observed behavior, proposed design, and supplied examples at the point where they appear.
2. Put at least one relevant fenced `mermaid` block beside the explanation in each substantive technical section that this skill covers. Title-only headings and sections containing only sources, navigation, or verification notes take their meaning from the views they support. Explain the invariant, boundary, or consequence the reader should see. Use separate diagrams when combining structure and behavior would blur the claim.
3. Choose by meaning from the index and read its linked reference file. Keep identifiers and relationships consistent across views of the same system. When evidence is incomplete, draw the supported portion and name the missing fact. Ask a focused question if that fact is essential to a required view.

## Preserve the meaning

- Exact identifiers, signatures, types, multiplicities, call direction, event names and enum values come from evidence. Keep a caller's used operations on the owner, and derive workflow calls from call sites or documented contracts. Start runtime views at the first action supported by the source.
- Before writing a diagram, distinguish direct relationships from paths through an intermediary. Draw each supported hop and preserve the intermediary. When an operation is named and its signature is open, use the operation name on the dependency label.
- Keep one abstraction level per view. Use a stable ID with a separate readable label. Label arrows with actions such as `publishes`, `reads`, or the actual operation. Use advanced constructs for documented relationships such as concurrent work, bounded retries, and exclusive ownership.
- Use concise engineering English inside diagrams by default and the user's language around them. Honor explicit language overrides and preserve exact source literals. Use commas, parentheses, or separate sentences for separators in authored text and diagrams. Keep U+00B7 and U+2014 out of authored text and preserve ASCII Mermaid connectors.
- For analysis and charts, preserve units, scale, population, hierarchy, and direction. Use the caption to distinguish measured facts, estimates, qualitative scores, and candidate causes.
- Keep diagrams legible at the delivery width. Shorten labels, split independent concerns, or use a supported layout setting when labels overlap. Icons are optional and should identify a role, state, or resource. Keep a text label that carries the same meaning.

## Verify the delivered form

1. Check each diagram against the source for ownership, direction, constraints, guards, and branch scope. Check the document for diagram placement, language, and readability.
2. Use fenced `mermaid` blocks with blank lines around them. Use the requested declaration or an alias verified on the target. Preserve a documented `-beta` suffix when it is part of the declaration. Parse and render each new or changed block with an available compatible renderer, then inspect the rendered labels, ports, crossings, and symbols at the intended width. Record the actual renderer and version used.
3. Check the target preview separately when accessible. A local parse confirms grammar in that runtime, a visual inspection confirms the reviewed appearance, and a destination preview confirms host behavior. On GitHub, a separate `info` block can report the deployed Mermaid version. Verify the saved representation after an authorized publication.
4. If renderer access is limited, preserve the source and report which checks are open. Use a text label, simpler supported view, or local static preview when it preserves the needed meaning. Keep any external publication within the task's authorization.

For [icons and image URLs](references/shared/icons-and-images.md) or [renderer troubleshooting](references/shared/renderer-compatibility.md), use the shared guidance. See [Mermaid syntax](https://mermaid.js.org/intro/syntax-reference.html) and [GitHub Markdown diagrams](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) for the current upstream and host references.
