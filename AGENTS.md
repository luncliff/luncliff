# AGENTS.md

Workspace instructions for VS Code, GitHub Copilot, and AI coding agents operating in this repository.

## Confirmed Architecture (3 Zones)

`docs/` is retired. This repository uses a clear three-zone structure aligned with the **LLM Wiki** extension and a **self-augmenting writing workflow**:

| Zone | Role | Ownership | Harness Strength |
| :--- | :--- | :--- | :--- |
| `inbox/` | Zero-friction short drafts, rough memos, and English writing practice | Human (protected) | **0** — excluded from `markdownlint-cli2` |
| `posts/` | Hand-written published blog posts (source of truth; do **not** copy into `.wiki/raw/`) | Human | **High** — human-reviewed before publish |
| `.wiki/` | **LLM Wiki** extension workspace (follow [`.wiki/AGENTS.md`](./.wiki/AGENTS.md)) | Shared | **Medium** — linted + `index.md`/`log.md` synced |

Inside `.wiki/`:

- `.wiki/raw/`: One-off raw sources, meeting notes, and migrated retrospective notes (immutable source material; `*.md` is git-ignored).
- `.wiki/wiki/`: Derived, interlinked knowledge base (`entities/`, `concepts/`, `sources/`, `index.md`, `log.md`). Treat pages here as rebuildable artifacts and cite relative source paths to prevent drift ("telephone game").
- `.wiki/wiki/writing/`: Personal language and writing corpus (`collocations.md`, `expressions.md`, `grammar-patterns.md`, `voice-and-culture.md`, `retrospectives.md`).

Other tracked folders:

- `images/`: Media assets referenced by posts and wiki pages.
- `scripts/`: Workspace utility scripts (including `build-llmwiki-vsix.ps1`).

## Knowledge Categories (Wiki Taxonomy)

Carried over from the retired `retrospective` skill. When capturing durable takeaways into `.wiki/wiki/` (or drafting notes in `.wiki/raw/` before ingestion), classify by purpose and capture the compact fact pattern as plain prose:

| Category (`slug`) | Purpose | Key Fields |
| :--- | :--- | :--- |
| `tech-learning` | A concept or technique now understood, to teach or relearn | Concept, Explanation, Trigger |
| `business-value` | Criteria that decided a call's worth for the goal at hand | Decision, Criteria applied, Evidence |
| `code-quality` | Coupling/cohesion issue in a module and the resulting call | Module/Component, Observation, Resulting change |
| `testing-verification` | A claim verified by a test, run, or reproduction | Claim, Method, Result |
| `architecture-patterns` | Structural or pattern choice, its forces, and tradeoffs | Context, Decision, Status (`proposed`/`accepted`/`superseded`), Consequences |
| `work-management` | Process friction or win in planning, tracking, or delegation | Situation, Change |

- Use concise, descriptive slugs for topics outside these six (`Takeaway`, `Evidence`, `Apply when`).
- If a takeaway spans multiple categories, record the relevant angle in each rather than duplicating identical text.
- Keep entries concise (prefer rule first, then minimal evidence or consequence) and update existing pages as the current best state instead of appending raw transcripts.

## Harness & Validation Rules

1. **Draft & source protection**:
   - Never overwrite, delete, or rewrite a user's rough draft in `inbox/` unless explicitly asked.
   - Never modify or delete source records in `.wiki/raw/` or hand-written posts in `posts/` during wiki ingestion or maintenance.
2. **Hard gate before completion**:
   - After modifying tracked Markdown or JSON files outside `inbox/` and `posts/`, run:
     ```powershell
     npm run lint
     ```
   - Do not report the task as complete until `npm run lint` exits with code `0`.
   - Use **VS Code Test Task** (`Harness: Lint All Docs & JSON`) or the terminal command above.
3. **Wiki consistency**:
   - When adding or editing pages under `.wiki/wiki/`, update [`.wiki/wiki/index.md`](./.wiki/wiki/index.md) and append an entry to [`.wiki/wiki/log.md`](./.wiki/wiki/log.md).
   - Periodically prune or merge redundant wiki pages during lint passes to avoid structural bloat and orphan pages.
   - Follow relative Markdown link rules in [`.wiki/AGENTS.md`](./.wiki/AGENTS.md) so the extension's `@wiki /lint` stays clean.

## Workflows

### 1. Ingest -> Wiki -> Publish
- **One-off sources**: Save to `.wiki/raw/` (or use **LLM Wiki: Add Source**) and ingest into `.wiki/wiki/sources/` and related concept/entity pages.
- **Hand-written posts**: Ingest directly from `posts/`; never duplicate them into `.wiki/raw/`.
- **Publish**: When a rough draft in `inbox/` or synthesized idea in `.wiki/wiki/` is ready to share, refine and move/publish it into `posts/`.

### 2. Writing Coach Mode (Self-Augmentation Loop)

For English technical writing practice, combine these rules with [`.github/skills/teach-english/SKILL.md`](./.github/skills/teach-english/SKILL.md).

When the user asks for feedback on a draft:

1. **Check prior patterns first**: Read `.wiki/wiki/writing/grammar-patterns.md` and `.wiki/wiki/writing/collocations.md` to catch recurring mistakes.
2. **No ghostwriting by default**: Do not rewrite the entire draft immediately.
3. **Limit feedback to the top 3 high-impact items** per pass to prevent cognitive overload.
4. **Use indirect metalinguistic cues (graduated scaffolding)**:
   - First point out: `Location / Excerpt`, `Layer` (`Diataxis/BLUF`, `Grammar/Collocation`, `Clarity/Register/Hedging`, or `Voice/Culture`), a concise **why** hint, and whether it is `new` or `recurring`.
   - Provide concrete rewrite options only when the user asks or after they try revising.
5. **Optional expansion**: When useful, include a compact **3-Register comparison** (`RFC/Spec` vs `Tech Blog` vs `Essay/Metaphor`) or a 1-line **word root / cultural nuance** note.
6. **Persist what was learned**: Only after the user finishes revising and confirms, log adopted `Before -> After` pairs, collocations, recurring mistakes, and a 1-line retrospective into `.wiki/wiki/writing/`, and update `.wiki/wiki/index.md` and `.wiki/wiki/log.md`.
7. **Lint-Driven Development (LDD)**: If a mechanical mistake repeats 3+ times and can be detected deterministically, suggest adding a lint rule rather than relying on memory.
