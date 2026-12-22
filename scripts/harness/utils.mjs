import fs from "node:fs";
import path from "node:path";

export function findRepoRoot(startDir = process.cwd()) {
  let dir = path.resolve(startDir);
  while (true) {
    if (fs.existsSync(path.join(dir, "package.json"))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) return path.resolve(startDir);
    dir = parent;
  }
}

export function walkFiles(dir, filterFn = () => true, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, filterFn, out);
    } else if (filterFn(full)) {
      out.push(full);
    }
  }
  return out;
}

export function toPosixRel(root, absPath) {
  return path.relative(root, absPath).split(path.sep).join("/");
}

/**
 * Minimal deterministic YAML frontmatter parser for the wiki schema.
 * Supports scalar strings, numbers, and simple `- item` / `[a, b]` lists.
 */
export function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { data: null, body: normalized, bodyStartLine: 1 };
  }
  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return { data: null, body: normalized, bodyStartLine: 1 };
  }
  const raw = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5);
  const bodyStartLine = normalized.slice(0, endIdx + 5).split("\n").length;

  const data = {};
  let currentKey = null;
  for (const line of raw.split("\n")) {
    const listMatch = line.match(/^\s*-\s+(.+)$/);
    if (listMatch && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      data[currentKey].push(stripQuotes(listMatch[1].trim()));
      continue;
    }
    const kvMatch = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kvMatch) continue;
    currentKey = kvMatch[1];
    const value = kvMatch[2].trim();
    if (value === "") {
      data[currentKey] = [];
    } else if (value.startsWith("[") && value.endsWith("]")) {
      data[currentKey] = value
        .slice(1, -1)
        .split(",")
        .map((s) => stripQuotes(s.trim()))
        .filter(Boolean);
    } else if (/^\d+$/.test(value)) {
      data[currentKey] = Number(value);
    } else {
      data[currentKey] = stripQuotes(value);
    }
  }
  return { data, body, bodyStartLine };
}

function stripQuotes(s) {
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

/**
 * Extract Markdown inline links `[text](target)` outside fenced/inline code.
 */
export function extractMarkdownLinks(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const links = [];
  let inFence = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const clean = line.replace(/`[^`]*`/g, "");
    const re = /(?<!!)\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
    let m;
    while ((m = re.exec(clean)) !== null) {
      links.push({ text: m[1], target: m[2], line: i + 1 });
    }
  }
  return links;
}

/**
 * Parse pipe-delimited Markdown tables into arrays of row objects.
 */
export function parseMarkdownTables(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const tables = [];
  for (let i = 0; i < lines.length - 1; i++) {
    const headerLine = lines[i].trim();
    const sepLine = lines[i + 1].trim();
    if (!headerLine.startsWith("|") || !sepLine.startsWith("|")) continue;
    if (!/^\|[\s:|-]+\|$/.test(sepLine)) continue;

    const headers = splitTableRow(headerLine);
    const rows = [];
    let j = i + 2;
    while (j < lines.length && lines[j].trim().startsWith("|")) {
      const cells = splitTableRow(lines[j].trim());
      const row = {};
      headers.forEach((h, idx) => {
        row[h] = cells[idx] ?? "";
      });
      rows.push({ row, line: j + 1 });
      j++;
    }
    tables.push({ headers, rows });
    i = j - 1;
  }
  return tables;
}

function splitTableRow(line) {
  return line
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

/**
 * Accepts YYYY-MM-DD and UTC ISO-8601 timestamps emitted by the LLM Wiki extension.
 */
export function isValidIsoDate(val) {
  return (
    typeof val === "string" &&
    /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)?$/.test(val)
  );
}
