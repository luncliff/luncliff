import { findRepoRoot } from "./utils.mjs";
import { checkWorkspaceAndWiki } from "./wiki-check.mjs";

const root = findRepoRoot(process.cwd());
const cmd = process.argv[2] ?? "verify";
const asJson = process.argv.includes("--json");

if (cmd === "verify") {
  const result = checkWorkspaceAndWiki(root);
  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log("\n=== Harness: Workspace & Wiki Mechanical Verification ===");
    console.log(
      `Zones: inbox=${result.stats.inboxDrafts} | posts=${result.stats.publishedPosts} | wiki_pages=${result.stats.pages} | indexed=${result.stats.indexed}`
    );
    console.log(
      `Writing corpus: collocations=${result.stats.writing.collocations} | expressions=${result.stats.writing.expressions} | patterns=${result.stats.writing.patterns} | word_roots=${result.stats.writing.wordRoots} | ldd_candidates=${result.stats.lddCandidates}`
    );
    if (result.errors.length > 0) {
      console.log(`\nErrors (${result.errors.length}):`);
      for (const e of result.errors) {
        console.log(`  [ERROR] ${e.rule} | ${e.line ? `${e.file}:${e.line}` : e.file} — ${e.message}`);
      }
    }
    if (result.warnings.length > 0) {
      console.log(`\nWarnings (${result.warnings.length}):`);
      for (const w of result.warnings) {
        console.log(`  [WARN]  ${w.rule} | ${w.line ? `${w.file}:${w.line}` : w.file} — ${w.message}`);
      }
    }
    if (result.lddCandidates.length > 0) {
      console.log("\nLDD Candidates (Count >= 3 in grammar-patterns.md):");
      for (const c of result.lddCandidates) {
        console.log(`  [LDD]   "${c.pattern}" (${c.category}, count=${c.count})`);
      }
    }
    if (result.errors.length === 0 && result.warnings.length === 0) {
      console.log("Clean: 0 errors, 0 warnings.");
    }
  }
  process.exit(result.errors.length > 0 ? 1 : 0);
} else if (cmd === "status") {
  const { stats, lddCandidates } = checkWorkspaceAndWiki(root);
  console.log(JSON.stringify({ stats, lddCandidates }, null, 2));
  process.exit(0);
} else {
  console.error(`Unknown command: ${cmd}`);
  console.error("Usage: node scripts/harness/run.mjs <verify [--json] | status>");
  process.exit(2);
}
