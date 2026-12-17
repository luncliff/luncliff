# Railroad grammar conventions

Railroad has four independent parsers. End every rule line, including the final line, with a literal `;` in the Mermaid fence. Check the end of each ABNF and PEG rule before rendering. Put each option or repetition inside the alternative it belongs to. Quote fixed tokens. Represent an operand such as a service name as a nonterminal if the concrete service is unspecified. [Railroad syntax](https://mermaid.js.org/syntax/railroad.html)
