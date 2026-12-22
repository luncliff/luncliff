import { findRepoRoot } from "./utils.mjs";
import { checkWorkspaceAndWiki } from "./wiki-check.mjs";

const root = findRepoRoot(process.cwd());
const { stats, errors } = checkWorkspaceAndWiki(root);

const msg = [
  `Workspace state: inbox=${stats.inboxDrafts}, posts=${stats.publishedPosts}, wiki_pages=${stats.pages}, ldd_candidates=${stats.lddCandidates}, harness_errors=${errors.length}.`,
  "Structure/links/counts belong to `npm run harness`; tone/register/coaching belong to prompts (`AGENTS.md`, `.github/skills/teach-english/SKILL.md`) and human review.",
  "Do not overwrite `inbox/` drafts, `posts/`, or `.wiki/raw/` sources. Separate facts from assumptions.",
].join(" ");

// Emit both shapes per .wiki/wiki/entities/github-copilot-hooks.md:
// - flat `additionalContext` for Copilot CLI
// - nested `hookSpecificOutput` for VS Code Copilot Chat Preview
console.log(
  JSON.stringify({
    additionalContext: msg,
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext: msg,
    },
  })
);
