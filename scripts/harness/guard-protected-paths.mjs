import fs from "node:fs";
import path from "node:path";

/**
 * Deterministic preToolUse guardrail for GitHub Copilot (VS Code & CLI).
 * Protects `inbox/`, `posts/`, and `.wiki/raw/` from accidental agent edits.
 * Fail-open on unrelated tools or read-only operations.
 */
const rawInput = fs.readFileSync(0, "utf8").trim();
if (!rawInput) {
  process.exit(0);
}

let payload;
try {
  payload = JSON.parse(rawInput);
} catch {
  // Invalid stdin payload should not block unrelated sessions unexpectedly.
  console.log(JSON.stringify({ continue: true }));
  process.exit(0);
}

const toolName = String(payload.tool_name ?? "").toLowerCase();
const isEditTool = /(edit|write|create_file|replace|delete|remove|patch|insert)/.test(toolName);

if (!isEditTool) {
  process.exit(0);
}

// Collect possible file path fields across Copilot CLI / VS Code tool schemas.
const input = payload.tool_input ?? {};
const candidates = [
  input.path,
  input.filePath,
  input.file_path,
  input.target,
  input.uri,
  ...(Array.isArray(input.files) ? input.files : []),
]
  .filter((v) => typeof v === "string")
  .map((p) => p.replace(/\\/g, "/"));

const protectedZones = [
  { re: /(^|\/)inbox\/.+\.md$/i, label: "inbox/ (user rough draft)" },
  { re: /(^|\/)posts\/.+\.md$/i, label: "posts/ (published source of truth)" },
  { re: /(^|\/)\.wiki\/raw\/.+\.md$/i, label: ".wiki/raw/ (immutable source material)" },
];

for (const candidate of candidates) {
  const normalized = path.posix.normalize(candidate);
  for (const zone of protectedZones) {
    if (zone.re.test(normalized)) {
      console.log(
        JSON.stringify({
          hookSpecificOutput: {
            hookEventName: "PreToolUse",
            permissionDecision: "ask",
            permissionDecisionReason: `Protected zone detected: ${zone.label} (${candidate}). Confirm only if the user explicitly asked to edit this file; otherwise coach in chat without overwriting.`,
          },
        })
      );
      process.exit(0);
    }
  }
}

process.exit(0);
