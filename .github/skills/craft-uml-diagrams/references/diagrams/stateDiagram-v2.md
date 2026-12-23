# State

Use for entity states, triggering events, guards, and outcomes. The Mermaid declaration is `stateDiagram-v2`. Examples describe a proposed order platform. Confirm its entities, bounds, and failure modes against the task's contracts and code before reuse.

Label transitions as `event [guard] / effect` when those details are known. Use exact enum values in existing systems. Add composite states for ownership and concurrent regions for actual parallel state. A fork and join express synchronization. Route cross-composite transitions through the boundary if required by the renderer.

```mermaid
stateDiagram-v2
    [*] --> Received
    state "Queued" as Queued
    state "Retry waiting" as Retry
    Received --> Queued: event delivered
    Queued --> Processing: worker receives message
    Processing --> Completed: processing succeeds
    Processing --> Retry: transient error [attempts remain]
    Retry --> Queued: retry becomes due
    Processing --> Failed: transient error [retry limit reached]
    Completed --> [*]
    Failed --> [*]
```
