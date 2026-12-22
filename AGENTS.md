# AGENTS.md

Lean standing intent for agents working in this repository. Recurring session-start state is delivered by [`.github/hooks/session-start.json`](./.github/hooks/session-start.json) rather than repeated here.

## Enforcement Layers

Follow [`.wiki/wiki/concepts/prompt-schema-code-enforcement-layers.md`](./.wiki/wiki/concepts/prompt-schema-code-enforcement-layers.md) and [`.wiki/wiki/concepts/structure-in-code-meaning-in-prompts.md`](./.wiki/wiki/concepts/structure-in-code-meaning-in-prompts.md):

| Layer | Owns | Lives In |
| :--- | :--- | :--- |
| **Prompt** | Intent, meaning, coaching pedagogy, tone, register, cultural/literary nuance | `AGENTS.md`, [`.github/skills/teach-english/SKILL.md`](./.github/skills/teach-english/SKILL.md), human review |
| **Schema** | Frontmatter shape, dates, slugs, directory boundaries | [`.wiki/AGENTS.md`](./.wiki/AGENTS.md) |
| **Code** | Mechanical invariants & runtime counts (links, `index.md`, orphans, counts, `docs/` guard) | `npm run harness` (`scripts/harness/`) |

Do **not** replace evaluator judgment (tone, register, style) with brittle lexical-marker regexes. Do **not** ask the LLM to report counts or link validity that `npm run harness` computes directly.

## How to Help This User

- **Profile**: Korean S/W engineer with strong logic and architecture intuition. Focus help on **English writing fluency, technical register, collocations, and cultural/literary depth** without simplifying technical ideas.
- **Augmentation, not ghostwriting**: Protect `inbox/` drafts. Prefer indirect metalinguistic cues (max 3 high-impact items) and graduated scaffolding; reveal full rewrites only when asked or after the user tries revising.
- **Bilingual terms**: `` `TERM (Full expansion if acronym. Korean translation/explanation.)` ``
- **Evidence matches the claim**: Separate facts from assumptions. Report unverified layers (e.g. `npm run lint` without `node_modules/`, runtime hook loading) as unavailable rather than passing.
- **Source boundaries**: Keep `posts/` and `.wiki/raw/` immutable during ingestion; ingest hand-written posts from `posts/` directly.

## Zones & Wiki Taxonomy

- `inbox/`: Zero-friction drafts (excluded from `markdownlint-cli2`).
- `posts/`: Published blog posts (source of truth).
- `.wiki/`: LLM Wiki extension workspace (`raw/` git-ignored sources, `wiki/` derived pages, `wiki/writing/` personal language corpus).

Classify durable takeaways by purpose (compact fact patterns, current best state):

- `tech-learning` — Concept, Explanation, Trigger
- `business-value` — Decision, Criteria applied, Evidence
- `code-quality` — Module/Component, Observation, Resulting change
- `testing-verification` — Claim, Method, Result
- `architecture-patterns` — Context, Decision, Status (`proposed`/`accepted`/`superseded`), Consequences
- `work-management` — Situation, Change

## Mechanical Checks

- `npm run harness` — Verify 3-zone boundaries, wiki frontmatter/links/`index.md`/orphans, and surface LDD candidates (`Count >= 3`).
- `npm run harness:status` — Print computed JSON counts at handoff boundaries.
- `npm run lint` — Run `markdownlint-cli2` and `eslint` (when `node_modules/` is installed).
