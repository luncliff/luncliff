# LLM Wiki change log

## [2026-08-14] initialized | wiki

Wiki knowledge base initialized.

## [2026-12-23] initialized | writing-corpus

Added `inbox/001-first-note.md` (zero-friction draft zone), root `AGENTS.md` (Writing Coach & harness rules), `.vscode/extensions.json`, `.vscode/tasks.json`, and five `wiki/writing/` concept pages (`collocations`, `expressions`, `grammar-patterns`, `voice-and-culture`, `retrospectives`). Registered them in `wiki/index.md`.

## [2026-12-23] retired | docs

Retired the top-level `docs/` directory to eliminate overlap with `.wiki/raw/`. Migrated the six local markdown notes from `docs/` into `.wiki/raw/` (git-ignored) and updated root `AGENTS.md` to reflect the confirmed 3-zone architecture (`inbox/`, `posts/`, `.wiki/`).

## [2026-08-15] corrected | wiki

Removed `raw/` (a duplicate of hand-written posts already tracked in the
repo's `posts/` folder). Repointed `source_path` in existing source pages to
`../posts/...`. Removed the spurious `.gitignore` source (auto-created and
re-ingested from `raw/` on extension activation) and its index entry.
Removed person-name entities from `wiki/index.md`.

## [2026-08-14] ingested | .gitignore

Ingested source ".gitignore" → sources/-summary.md
## [2026-12-22] ingested | architecture-patterns.md

Ingested source "architecture-patterns.md" → sources/architecture-patterns-summary.md

## [2026-12-22] ingested | business-value.md

Ingested source "business-value.md" → sources/business-value-summary.md

## [2026-12-22] ingested | testing-verification.md

Ingested source "testing-verification.md" → sources/testing-verification-summary.md

## [2026-12-22] ingested | code-quality.md

Ingested source "code-quality.md" → sources/code-quality-summary.md

## [2026-12-22] ingested | work-management.md

Ingested source "work-management.md" → sources/work-management-summary.md

## [2026-12-22] ingested | tech-learning.md

Ingested source "tech-learning.md" → sources/tech-learning-summary.md

## [2026-12-22] enriched | sources/code-quality-summary.md

LLM added 0 entities, 3 concepts, 4 crosslinks.

## [2026-12-22] enriched | sources/business-value-summary.md

LLM added 0 entities, 4 concepts, 5 crosslinks.

## [2026-12-22] enriched | sources/work-management-summary.md

LLM added 0 entities, 4 concepts, 5 crosslinks.

## [2026-12-22] enriched | sources/architecture-patterns-summary.md

LLM added 1 entities, 4 concepts, 6 crosslinks.

## [2026-12-22] enriched | sources/tech-learning-summary.md

LLM added 2 entities, 3 concepts, 6 crosslinks.

## [2026-12-22] enriched | sources/testing-verification-summary.md

LLM added 2 entities, 3 concepts, 6 crosslinks.

## [2026-12-23] retired | retrospective-skill

Removed `.github/skills/retrospective/` and folded its six knowledge categories (`tech-learning`, `business-value`, `code-quality`, `testing-verification`, `architecture-patterns`, `work-management`) and compact field patterns into root `AGENTS.md`.

