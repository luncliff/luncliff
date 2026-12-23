# Railroad DSL

Use for explicit grammar layout built from Railroad node constructors. The Mermaid declaration is `railroad-beta`.

Use `railroad-beta` to construct a layout directly. Named rules use `=` and lowercase constructors, as in `command = sequence(terminal("show"), choice(terminal("--all"), nonterminal("name"))) ;`.

[Shared Railroad grammar conventions](../shared/railroad-grammar.md)
