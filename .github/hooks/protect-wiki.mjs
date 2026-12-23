import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const guidance = "Do not create, modify, move, or delete anything in .wiki. Do not read anything in .wiki/raw. These rules apply to every tool, including LLM Wiki tools and delegated work. Exclude .wiki/raw from broad searches.";
const reads = new Set(["read", "view", "read_file", "list_dir", "glob", "grep", "rg", "file_search", "grep_search"]);
const writes = new Set([
  "apply_patch", "create", "create_directory", "create_file", "delete", "delete_file",
  "edit", "edit_file", "insert_edit_into_file", "move_file", "multi_replace_string_in_file",
  "rename_file", "replace_string_in_file", "str_replace_editor", "write", "write_file",
]);
const shells = new Set(["bash", "powershell", "shell", "terminal", "run_in_terminal"]);
const targets = new Set([
  "path", "paths", "filePath", "file_path", "uri", "target", "source", "destination",
  "oldPath", "newPath", "old_path", "new_path", "sourcePath", "destinationPath",
  "cwd", "workdir", "pattern", "includePattern", "glob",
]);
const wiki = fileURLToPath(new URL("../../.wiki", import.meta.url));

function* targetPaths(value, isTarget = false) {
  if (typeof value === "string" && isTarget) yield value;
  else if (Array.isArray(value)) {
    for (const item of value) yield* targetPaths(item, isTarget);
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      yield* targetPaths(item, targets.has(key) || key === "files");
    }
  }
}

function inside(candidate, directory, cwd) {
  const file = candidate.startsWith("file://") ? fileURLToPath(candidate) : candidate;
  const relative = path.relative(directory, path.resolve(cwd, file.replace(/[\\/]/g, path.sep)));
  return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

function check(payload) {
  const toolName = payload.toolName ?? payload.tool_name;
  if (typeof toolName !== "string") throw new Error("Missing Copilot hook tool name.");
  const tool = toolName.toLowerCase();
  if (!reads.has(tool) && !writes.has(tool) && !shells.has(tool)) return {};

  let args = payload.toolArgs ?? payload.tool_input;
  if (typeof args === "string") {
    args = args.startsWith("*** Begin Patch") ? { input: args } : JSON.parse(args);
  }
  if (!args || typeof args !== "object") throw new Error(`Missing arguments for ${tool}.`);

  const cwd = payload.cwd ?? path.dirname(wiki);
  const raw = path.join(wiki, "raw");
  const candidates = [...targetPaths(args)];
  if (typeof args.input === "string") {
    for (const [, file] of args.input.matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+)\r?$/gm)) {
      candidates.push(file.trim());
    }
  }
  const blocked = shells.has(tool)
    // shortcut: shell text is not a filesystem policy; use sandbox rules for indirect access.
    ? [cwd, ...candidates].some((file) => inside(file, wiki, cwd)) ||
      /(?:^|[^a-z0-9_.-])\.wiki(?=$|[^a-z0-9_.-])/i.test(args.command ?? "")
    : candidates.some((file) => inside(file, writes.has(tool) ? wiki : raw, cwd));

  return blocked ? { permissionDecision: "deny", permissionDecisionReason: guidance } : {};
}

const payload = JSON.parse(fs.readFileSync(0, "utf8"));
let result;
if (payload.hook_event_name === "PreToolUse" ||
    (payload.hook_event_name === undefined && typeof payload.toolName === "string")) {
  result = check(payload);
} else if (payload.hook_event_name === "SessionStart" ||
           (payload.hook_event_name === undefined && ["startup", "resume", "new"].includes(payload.source))) {
  result = { additionalContext: guidance };
} else {
  throw new Error("Unsupported or missing Copilot hook event.");
}
process.stdout.write(JSON.stringify(result));
