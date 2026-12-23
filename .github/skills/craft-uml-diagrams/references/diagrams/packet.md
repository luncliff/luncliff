# Packet

Use for wire fields with fixed or documented inclusive bit ranges. The Mermaid declaration is `packet`.

Packet fields form a flat sequence of inclusive bit ranges. Each start follows the previous end plus one. Put a header name in the diagram title or caption. A parent range plus its child ranges overlaps bits and fails parsing. Preserve offset numbering separately from byte order. [Packet syntax](https://mermaid.js.org/syntax/packet.html)
