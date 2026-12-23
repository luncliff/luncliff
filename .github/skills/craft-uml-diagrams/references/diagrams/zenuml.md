# ZenUML

Use for code-shaped interactions with nested calls, exceptions, and cleanup. The Mermaid declaration is `zenuml`.

Confirm that the renderer has registered the ZenUML external diagram plugin. ZenUML uses `try { … } catch { … } finally { … }` and can express nested synchronous calls. For an alias use `A as Alias`. A simple message is `A->B: message`. Confirm that cleanup belongs in `finally` and conditional compensation belongs in the catch. [ZenUML syntax and registration](https://mermaid.js.org/syntax/zenuml.html)

[Renderer compatibility](../shared/renderer-compatibility.md)
