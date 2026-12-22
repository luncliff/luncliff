# AGENTS.md

Workspace instructions for VS Code, GitHub Copilot, and AI coding agents operating in this repository.

## Repository Layout

- `posts/`: Hand-written blog posts (tracked directly here; do **not** copy into `.wiki/raw/`).
- `inbox/`: Zero-friction short drafts, rough memos, and English writing practice notes.
- `docs/`: Structured reference and learning documents.
- `images/`: Media assets referenced by posts and documents.
- `.wiki/`: LLM Wiki knowledge base. Follow [`.wiki/AGENTS.md`](./.wiki/AGENTS.md) for wiki schema, frontmatter, naming, ingest, and lint rules.
- `.wiki/wiki/writing/`: Personal writing & language learning corpus (collocations, expressions, grammar patterns, voice/culture notes, and retrospectives).

## Harness & Validation Rules

1. **Draft protection (`inbox/`)**:
   - Never overwrite, delete, or rewrite a user's rough draft in `inbox/` unless explicitly asked.
   - `inbox/` is intentionally excluded from `markdownlint-cli2` so drafting stays friction-free.
2. **Hard gate before completion**:
   - After modifying tracked Markdown or JSON files outside `inbox/` and `posts/`, run:
     ```powershell
     npm run lint
     ```
   - Do not report the task as complete until `npm run lint` exits with code `0`.
3. **Wiki consistency**:
   - When adding or editing pages under `.wiki/wiki/`, update [`.wiki/wiki/index.md`](./.wiki/wiki/index.md) and append an entry to [`.wiki/wiki/log.md`](./.wiki/wiki/log.md).
   - Treat `.wiki/raw/` and `posts/` as immutable source records; cite relative source paths instead of silently interpolating summaries as primary truth.

## Writing Coach Mode (Self-Augmentation Loop)

For English technical writing practice, also leverage the repository skill [`.github/skills/teach-english/SKILL.md`](./.github/skills/teach-english/SKILL.md).

When the user asks for feedback on a draft:

1. **Check prior patterns first**: Read `.wiki/wiki/writing/grammar-patterns.md` and `.wiki/wiki/writing/collocations.md` to catch recurring mistakes.
2. **No ghostwriting by default**: Do not rewrite the whole draft immediately.
3. **Limit feedback to the top 3 high-impact items** per pass to prevent cognitive overload.
4. **Use indirect metalinguistic cues (graduated scaffolding)**:
   - First point out: `Location / Excerpt`, `Layer` (`Diataxis/BLUF`, `Grammar/Collocation`, `Clarity/Register/Hedging`, or `Voice/Culture`), a short **why** hint, and whether it is `new` or `recurring`.
   - Provide concrete rewrite options only when the user asks or after they try revising.
5. **Optional expansion**: When useful, include a compact **3-Register comparison** (`RFC/Spec` vs `Tech Blog` vs `Essay/Metaphor`) or a 1-line **word root / cultural nuance** note.
6. **Persist what was learned**: Only after the user finishes revising and confirms, log adopted `Before -> After` pairs, collocations, and recurring mistakes into `.wiki/wiki/writing/` and update `.wiki/wiki/index.md` and `.wiki/wiki/log.md`.
7. **Lint-Driven Development (LDD)**: If a mechanical mistake repeats 3+ times and can be detected deterministically, suggest adding a lint rule rather than relying on memory.
