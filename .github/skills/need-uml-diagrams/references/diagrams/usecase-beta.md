# Use Case

Use for actors, system capabilities, and include or extend relationships. The Mermaid declaration is `usecase-beta`.

`usecase-beta` is supported upstream from Mermaid 12.0.0. Actor links describe access or participation. Give an actor its display label with `actor ID("Display label")`. For include, retain the colon and order in `Cancel ..> : include Policy`. The Sequence alias grammar is specific to Sequence. Use a short actor-to-capability table if the requested host has no Use Case renderer and keep the use-case source for a compatible preview if helpful.

```mermaid
usecase-beta
    direction LR
    actor Customer("Customer")
    actor Support("Support operator")
    actor Identity("Amazon Cognito")@{ icon: "logos:aws-cognito" }
    systemBoundary "Order portal"
      Lookup("View order")
      Cancel("Cancel order")
      Policy("Check cancellation policy")
      SignIn("Sign in")
    end
    Customer --> Lookup
    Customer --> Cancel
    Support --> Lookup
    Identity --> SignIn
    Cancel ..> : include Policy
    Cancel ..> : include SignIn
```

For an actor with a registered icon, put the icon on the actor metadata. Keep a complete actor label when icon pack support is uncertain. [Use Case syntax](https://mermaid.js.org/syntax/usecase.html)

[Icons and image URLs](../shared/icons-and-images.md)

[Renderer compatibility](../shared/renderer-compatibility.md)
