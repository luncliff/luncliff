# Diagnose and verify compatibility

1. A parser or diagram detection error calls for checking the exact declaration, quoting, and version. Try the smallest source that retains the failing grammar.
2. A successful parse with a blank or fallback icon calls for checking icon registry, asset URL or policy, or glyph availability, depending on the mechanism. A successful SVG render alone does not establish that all assets appeared.
3. For layout errors, shorten labels, split views, or adjust supported settings. Inspect at the actual width and confirm where arrowheads and relation labels land.
4. For a Markdown host, verify its deployed runtime and any required plugin, icon, and configuration support. Record the local parser, local visual check, and destination check as distinct results. For an offline artifact, embed the resolved SVGs and check the saved file with external requests blocked. Keep fenced Mermaid source alongside the static result when source reuse is part of the request.

The catalog's Mermaid 12.4.1 render is evidence about that runtime and its configured assets. Use the target renderer's result for host-specific compatibility. [Mermaid syntax](https://mermaid.js.org/intro/syntax-reference.html) and [GitHub version probe](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams#checking-your-version-of-mermaid).
