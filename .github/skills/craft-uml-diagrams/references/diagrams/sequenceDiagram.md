# Sequence

Use for calls, returns, asynchronous messages, retries, and failures across participants. The Mermaid declaration is `sequenceDiagram`. Examples describe a proposed order platform. Confirm its entities, bounds, and failure modes against the task's contracts and code before reuse.

The proposed intake binds the caller and key to one stored payload hash using a uniqueness constraint. The order and outbox event commit in the same transaction. Broker acknowledgment loss can cause re-publication, so the consumer uses the stable event ID for deduplication. Keep the HTTP return, publisher retry budget, and consumer processing as separate boundaries.

```mermaid
sequenceDiagram
    autonumber
    actor Client
    participant API as Orders API
    participant DB as Order DB
    participant Relay as Outbox relay
    participant Queue as Event queue
    Client->>API: POST /orders with Idempotency-Key
    API->>DB: Atomically insert order and outbox for caller and key
    alt New key committed
        DB-->>API: New order
        API-->>Client: 201 Created
        loop Until broker acknowledgment or retry budget exhausted
            Relay->>Queue: Publish using stable event ID
            Queue-->>Relay: Acknowledgment on success
        end
        alt Broker acknowledgment received
            Relay->>DB: Mark outbox event published
        else Retry budget exhausted
            Relay->>DB: Keep event pending for recovery
        end
    else Existing key and same payload hash
        DB-->>API: Existing order
        API-->>Client: 200 Existing order
    else Existing key and different payload hash
        DB-->>API: Conflicting hash
        API-->>Client: 409 Conflict
    end
```

Use `alt` for alternatives, `opt` for optional paths, and `par` only for concurrent branches. Use `critical` or `break` for the corresponding execution semantics. Match call, reply, asynchronous delivery, and activation syntax to the meaning of the arrows. Scope a retry to the work actually repeated and show the exhaustion path when established.

Use commas or separate notes for explanatory clauses inside a Mermaid sequence. A literal semicolon in a note or message can be parsed as a statement boundary.

Audit the arrows by meaning. Use `Relay-)Queue: Publish event` when the publish is explicitly asynchronous, with a separate acknowledgment if documented. A committing write and an asynchronous publish are distinct guarantees. Show at-least-once separately from the uniqueness of stored rows. When relative order is unspecified, keep that interaction in prose or in a separate view. A message placed below a write asserts order even if a note calls the order unknown. For a composite key relationship, determine whether the parent key participates in the child key before choosing an identifying line. A foreign key alone gives a non-identifying relationship.
