# Gantt

Use for dated tasks, durations, dependencies, and milestones. The Mermaid declaration is `gantt`.

Use `after id1 id2` for a join on two dependencies and `milestone, gate, after id1 id2, 0d` for a zero-duration gate. Specify `excludes weekends` when workdays are required. [Gantt syntax](https://mermaid.js.org/syntax/gantt.html)
