# Radar

Use for scores for several options across the same dimensions. The Mermaid declaration is `radar-beta`.

Give each axis a stable ID and a quoted display label. Curve values follow the axis declaration order. Keep the curve label and its score list on the same line. Set explicit `min 0` and `max 5` for a 0–5 scale.

```mermaid
radar-beta
    title Recovery options
    axis rto["RTO"], rpo["RPO"], ops["Ops simplicity"]
    curve active["Active"]{5, 5, 2}
    curve warm["Warm"]{4, 4, 3}
    min 0
    max 5
```

[Radar syntax](https://mermaid.js.org/syntax/radar.html)
