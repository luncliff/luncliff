# TreeView

Use for file paths or other named items in a parent-child hierarchy. The Mermaid declaration is `treeView-beta`.

Indent each child below its parent. Built-in file and folder icons require `config.treeView.showIcons: true` in supported frontmatter. Explicit `icon(pack:name)` overrides the node icon. A readable runtime annotation is enough when the host lacks the requested brand pack.

```mermaid
treeView-beta
    payments/
        apps/
            checkout-api/
                Dockerfile
            refund-worker/ icon(logos:aws-lambda) ## Lambda runtime
                src/
        runbooks/
            replay.md
```

[TreeView syntax](https://mermaid.js.org/syntax/treeView.html)

[Icons and image URLs](../shared/icons-and-images.md)
