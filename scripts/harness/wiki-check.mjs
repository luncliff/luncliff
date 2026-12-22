import fs from "node:fs";
import path from "node:path";
import {
  extractMarkdownLinks,
  isValidIsoDate,
  parseFrontmatter,
  parseMarkdownTables,
  toPosixRel,
  walkFiles,
} from "./utils.mjs";

const ALLOWED_TYPES = new Set(["entity", "concept", "source", "summary", "query"]);
const DATE_FIELDS = ["created", "updated", "ingested"];

function countNonPlaceholderRows(filePath, keyCol) {
  if (!fs.existsSync(filePath)) return 0;
  let total = 0;
  for (const t of parseMarkdownTables(fs.readFileSync(filePath, "utf8"))) {
    for (const { row } of t.rows) {
      const firstVal = keyCol ? row[keyCol] : Object.values(row)[0];
      if (firstVal && !firstVal.startsWith("*(")) total++;
    }
  }
  return total;
}

/**
 * Pure mechanical checks and runtime counts for the 3-zone workspace + LLM Wiki.
 * Intentionally excludes tone/register/lexical markers (those belong in prompts/human review).
 */
export function checkWorkspaceAndWiki(root) {
  const errors = [];
  const warnings = [];

  const inboxDir = path.join(root, "inbox");
  const postsDir = path.join(root, "posts");
  const rawDir = path.join(root, ".wiki", "raw");
  const wikiDir = path.join(root, ".wiki", "wiki");
  const indexPath = path.join(wikiDir, "index.md");

  // 1. Zone boundary checks
  if (fs.existsSync(path.join(root, "docs"))) {
    errors.push({
      rule: "zone-retired-docs",
      file: "docs/",
      message: "Retired `docs/` directory exists. Move notes to `.wiki/raw/` and remove `docs/`.",
    });
  }

  if (fs.existsSync(postsDir) && fs.existsSync(rawDir)) {
    const postNames = new Set(fs.readdirSync(postsDir).filter((f) => f.endsWith(".md")));
    for (const rawFile of fs.readdirSync(rawDir).filter((f) => f.endsWith(".md"))) {
      if (postNames.has(rawFile)) {
        warnings.push({
          rule: "zone-duplicate-post",
          file: `.wiki/raw/${rawFile}`,
          message: "Same filename exists in `posts/`. Ingest hand-written posts from `posts/` directly.",
        });
      }
    }
  }

  const inboxDrafts = fs.existsSync(inboxDir)
    ? fs.readdirSync(inboxDir).filter((f) => f.endsWith(".md")).length
    : 0;
  const publishedPosts = fs.existsSync(postsDir)
    ? fs.readdirSync(postsDir).filter((f) => f.endsWith(".md")).length
    : 0;

  if (!fs.existsSync(wikiDir)) {
    errors.push({
      rule: "wiki-missing",
      file: ".wiki/wiki/",
      message: "Missing `.wiki/wiki/` directory.",
    });
    return {
      errors,
      warnings,
      lddCandidates: [],
      stats: { inboxDrafts, publishedPosts, pages: 0, indexed: 0, lddCandidates: 0, writing: {} },
    };
  }

  // 2. Collect wiki pages (excluding index.md and log.md)
  const allWikiMd = walkFiles(wikiDir, (p) => p.endsWith(".md"));
  const pages = allWikiMd.filter((p) => {
    const rel = toPosixRel(wikiDir, p);
    return rel !== "index.md" && rel !== "log.md";
  });

  const inbound = new Map();
  for (const p of pages) inbound.set(path.resolve(p), 0);

  // 3. Parse index.md links
  const indexedPaths = new Set();
  if (fs.existsSync(indexPath)) {
    const indexText = fs.readFileSync(indexPath, "utf8");
    for (const link of extractMarkdownLinks(indexText)) {
      if (/^(https?:|mailto:|#)/.test(link.target)) continue;
      const targetNoHash = decodeURIComponent(link.target.split("#")[0]);
      if (!targetNoHash.endsWith(".md")) continue;
      const resolved = path.resolve(path.dirname(indexPath), targetNoHash);
      if (!fs.existsSync(resolved)) {
        errors.push({
          rule: "stale-index-entry",
          file: ".wiki/wiki/index.md",
          line: link.line,
          message: `Index entry points to missing file: ${link.target}`,
        });
      } else {
        indexedPaths.add(resolved);
      }
    }
  } else {
    errors.push({
      rule: "missing-index",
      file: ".wiki/wiki/index.md",
      message: "Missing `.wiki/wiki/index.md`.",
    });
  }

  // 4. Validate each wiki page (schema, naming, links, source_path)
  for (const absPath of pages) {
    const rel = toPosixRel(root, absPath);
    const baseNoExt = path.basename(absPath, ".md");
    const raw = fs.readFileSync(absPath, "utf8");
    const { data, body, bodyStartLine } = parseFrontmatter(raw);

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(baseNoExt)) {
      warnings.push({
        rule: "wiki-slug-naming",
        file: rel,
        message: `Filename \`${baseNoExt}.md\` should be lowercased alphanumeric with hyphens.`,
      });
    }

    if (!data) {
      errors.push({
        rule: "frontmatter-missing",
        file: rel,
        message: "Missing YAML frontmatter (`type` and `title` required).",
      });
    } else {
      if (!data.type || !ALLOWED_TYPES.has(data.type)) {
        errors.push({
          rule: "frontmatter-type",
          file: rel,
          message: `Invalid or missing \`type\`: ${data.type ?? "(none)"}. Expected: ${[...ALLOWED_TYPES].join(", ")}.`,
        });
      }
      if (!data.title || String(data.title).trim() === "") {
        errors.push({
          rule: "frontmatter-title",
          file: rel,
          message: "Missing required `title` field in frontmatter.",
        });
      }
      for (const df of DATE_FIELDS) {
        if (data[df] !== undefined && !isValidIsoDate(data[df])) {
          errors.push({
            rule: "frontmatter-date",
            file: rel,
            message: `Invalid \`${df}\` date format: ${data[df]}. Use YYYY-MM-DD or UTC ISO-8601.`,
          });
        }
      }
      if (data.source_path) {
        const srcCandidates = [
          path.resolve(path.dirname(absPath), data.source_path),
          path.resolve(root, ".wiki", data.source_path),
          path.resolve(root, data.source_path),
        ];
        if (!srcCandidates.some((c) => fs.existsSync(c))) {
          warnings.push({
            rule: "source-path-missing",
            file: rel,
            message: `\`source_path\` does not resolve locally: ${data.source_path}`,
          });
        }
      }
    }

    for (const link of extractMarkdownLinks(body)) {
      if (/^(https?:|mailto:|#)/.test(link.target)) continue;
      const targetNoHash = decodeURIComponent(link.target.split("#")[0]);
      if (!targetNoHash.endsWith(".md")) continue;
      const resolved = path.resolve(path.dirname(absPath), targetNoHash);
      if (!fs.existsSync(resolved)) {
        errors.push({
          rule: "broken-link",
          file: rel,
          line: bodyStartLine + link.line - 1,
          message: `Broken relative link: ${link.target}`,
        });
      } else if (inbound.has(resolved) && resolved !== path.resolve(absPath)) {
        inbound.set(resolved, inbound.get(resolved) + 1);
      }
    }

    if (!indexedPaths.has(path.resolve(absPath))) {
      warnings.push({
        rule: "index-completeness",
        file: rel,
        message: "Page is not listed in `.wiki/wiki/index.md`.",
      });
    }
  }

  // 5. Orphan pages
  for (const absPath of pages) {
    const resolved = path.resolve(absPath);
    if (inbound.get(resolved) === 0 && !indexedPaths.has(resolved)) {
      warnings.push({
        rule: "orphan-page",
        file: toPosixRel(root, absPath),
        message: "Orphan page: no inbound links and not listed in `index.md`.",
      });
    }
  }

  // 6. Root Markdown relative links
  for (const rootDoc of ["AGENTS.md", "README.md", "references.md", ".github/copilot-instructions.md"]) {
    const abs = path.join(root, rootDoc);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, "utf8");
    for (const link of extractMarkdownLinks(text)) {
      if (/^(https?:|mailto:|#)/.test(link.target)) continue;
      const targetNoHash = decodeURIComponent(link.target.split("#")[0]);
      if (!targetNoHash) continue;
      const resolved = path.resolve(path.dirname(abs), targetNoHash);
      if (!fs.existsSync(resolved)) {
        errors.push({
          rule: "broken-link",
          file: rootDoc,
          line: link.line,
          message: `Broken relative link: ${link.target}`,
        });
      }
    }
  }

  // 7. Compute writing-corpus counts & LDD candidates from runtime files
  const writingDir = path.join(wikiDir, "writing");
  const patternsPath = path.join(writingDir, "grammar-patterns.md");
  const lddCandidates = [];
  if (fs.existsSync(patternsPath)) {
    for (const t of parseMarkdownTables(fs.readFileSync(patternsPath, "utf8"))) {
      for (const { row, line } of t.rows) {
        const count = Number(row.Count);
        if (!Number.isNaN(count) && count >= 3) {
          lddCandidates.push({
            pattern: row.Pattern,
            category: row.Category,
            count,
            line,
          });
        }
      }
    }
  }

  const writing = {
    collocations: countNonPlaceholderRows(path.join(writingDir, "collocations.md")),
    expressions: countNonPlaceholderRows(path.join(writingDir, "expressions.md"), "Before (Draft)"),
    patterns: countNonPlaceholderRows(patternsPath, "Pattern"),
    wordRoots: countNonPlaceholderRows(path.join(writingDir, "voice-and-culture.md"), "Term"),
  };

  return {
    errors,
    warnings,
    lddCandidates,
    stats: {
      inboxDrafts,
      publishedPosts,
      pages: pages.length,
      indexed: indexedPaths.size,
      lddCandidates: lddCandidates.length,
      writing,
    },
  };
}
