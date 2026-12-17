# Emoji, built-in symbols, registered SVGs, and image URLs

| Use | Mechanism | Check |
| --- | --- | --- |
| Mark a role or transition | Unicode in an ordinary label such as `"✅ Completed"` or `participant Relay as 🔁 Outbox relay` | Check glyph and label width in the preview. The text carries the role. |
| Mark a generic resource | Built-in symbol such as Architecture `service db(database)[Order DB]` | Check the diagram-specific symbol. |
| Identify a vendor service | Architecture `service fn(logos:aws-lambda)[Order Lambda]`, Use Case `@{ icon: "logos:aws-cognito" }`, or TreeView `icon(logos:aws-lambda)` | Confirm the exact pack registration and icon name on the destination. |
| Add an icon or image to a requested Flowchart | Node metadata `E@{ icon: "logos:aws-lambda", label: "Roll back Lambda canary" }` or `E@{ img: "URL", label: "Roll back Lambda canary" }` | The icon uses a registered pack. Check image URL resolution, host policy, and the resulting SVG. |

For a renderer you control, register the pack before rendering. Mermaid's Iconify registration can use a bundled JSON pack or a public loader. For a managed host, confirm the pack directly or use its built-in symbols or ordinary text. Use HTML labels only when the content needs them and the target's setting supports them. Derive permissions for HTML or arbitrary URLs from the host configuration.

```javascript
mermaid.registerIconPacks([{
  name: "logos",
  loader: async () => {
    const response = await fetch("https://unpkg.com/@iconify-json/logos@1/icons.json");
    if (!response.ok) throw new Error("Iconify Logos HTTP " + response.status);
    return response.json();
  }
}]);
```

[Icon registration](https://mermaid.js.org/config/icons.html), [Iconify Logos](https://icon-sets.iconify.design/logos/), [TreeView](https://mermaid.js.org/syntax/treeView.html), and [Flowchart image and icon shapes](https://mermaid.js.org/syntax/flowchart.html#special-shapes-in-mermaid-flowcharts-v11-3-0).
