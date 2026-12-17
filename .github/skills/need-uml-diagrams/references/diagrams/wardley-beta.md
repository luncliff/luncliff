# Wardley Map

Use for user need, value-chain dependencies, visibility, and market evolution. The Mermaid declaration is `wardley-beta`.

Use an `anchor` for user need and `component Name [visibility, evolution]` for value-chain elements. The dependency arrow is `->`. An `evolve Name 0.71` directive takes a single new evolution value. Preserve the component's visibility unless the source changes it.

```mermaid
wardley-beta
    title Checkout dependencies
    anchor Merchant need [0.95, 0.62]
    component Fast checkout [0.8, 0.55]
    component Routing [0.57, 0.49]
    Merchant need -> Fast checkout
    Fast checkout -> Routing
    evolve Routing 0.71
```

[Wardley syntax](https://mermaid.js.org/syntax/wardley.html)
