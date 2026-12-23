# Entity Relationship

Use for persisted entities, keys, nullability, and cardinalities. The Mermaid declaration is `erDiagram`. Examples describe a proposed order platform. Confirm its entities, bounds, and failure modes against the task's contracts and code before reuse.

Map both ends from evidence. Read the right endpoint as exactly one `||`, zero or one `o|`, zero or more `o{`, or one or more `|{`. Mirror the symbols on the left. A solid edge marks an identifying relationship, where the parent's key participates in the child's identity. A dashed edge marks a non-identifying relationship. Annotate nullable columns with a comment such as `"nullable"`. Document scoped composite uniqueness in prose or DDL. If the user needs known field names and their types are unavailable, use `unspecified` as the required type token and define it as a documentation placeholder.

```mermaid
erDiagram
    CUSTOMER ||..o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEM : contains
    ORDERS ||..o{ PAYMENT_ATTEMPT : authorizes
    CUSTOMER {
      uuid customer_id PK
      string email UK
    }
    ORDERS {
      uuid order_id PK
      uuid customer_id FK
      string idempotency_key
      string payload_hash
    }
    ORDER_ITEM {
      uuid order_id PK, FK
      int line_no PK
      string sku
      int quantity
    }
    PAYMENT_ATTEMPT {
      uuid attempt_id PK
      uuid order_id FK
      string provider_ref UK "nullable until submitted"
      string status
    }
```

The example scopes the request key to `(customer_id, idempotency_key)`. Every line belongs to one order. An order may exist before its first payment attempt.

[Requirement](https://mermaid.js.org/syntax/requirementDiagram.html), [Class](https://mermaid.js.org/syntax/classDiagram.html), [Sequence](https://mermaid.js.org/syntax/sequenceDiagram.html), [State](https://mermaid.js.org/syntax/stateDiagram.html), [ER](https://mermaid.js.org/syntax/entityRelationshipDiagram.html).
