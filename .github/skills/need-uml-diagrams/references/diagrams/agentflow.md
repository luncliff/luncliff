# Agentflow

Use for agent tasks, tool calls, evidence, decisions, and approval paths. The Mermaid declaration is `agentflow`.

Agentflow uses `flow name["Label"]` and `end` to group one agent's work. Use metadata such as `@{ shape: task }`, `tool`, `decision`, and `action` for the role of each node. Connect the decision to both outcomes. Model a human approval as a decision, with publishing on its approved path.

```mermaid
agentflow TB
    flow reviewer["Review agent"]
      check["Check claims"]@{ shape: task }
      lookup["Repository search"]@{ shape: tool }
      check --> lookup
    end
    approval["Human approved?"]@{ shape: decision }
    publish["Publish"]@{ shape: action }
    revise["Request revision"]@{ shape: task }
    reviewer --> approval
    approval -->|Yes| publish
    approval -->|No| revise
```

[Agentflow syntax](https://mermaid.js.org/syntax/agentflow.html)
