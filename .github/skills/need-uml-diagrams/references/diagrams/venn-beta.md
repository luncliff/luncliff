# Venn

Use for membership in sets and their overlap. The Mermaid declaration is `venn-beta`.

Define a stable ID and label for each set. Use `union` for two-way and three-way overlaps in Mermaid's Venn DSL. Preserve the specified membership and describe areas as unscaled when appropriate.

```mermaid
venn-beta
    title Replay capabilities
    set Ops["Operations role"]
    set Sec["Security approval"]
    set Audit["Audit trail"]
    union Ops,Audit["Inspect"]
    union Sec,Audit["Review"]
    union Ops,Sec,Audit["Replay"]
```

[Venn syntax](https://mermaid.js.org/syntax/venn.html)
