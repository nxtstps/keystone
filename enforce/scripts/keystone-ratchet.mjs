#!/usr/bin/env node
/**
 * Nxt AI Compliance Keystone — the ratchet.
 *
 * Dependency-free. Scans the repo for a small set of security-smell patterns, counts them per
 * check, and compares against a committed baseline (keystone-ratchet.baseline.json). The count
 * for a check may SHRINK but never GROW — so pre-existing issues are frozen in place and no new
 * one can land. This is what makes mid-project adoption possible without a stop-the-world fix.
 *
 *   node keystone-ratchet.mjs            # check; exit 1 if any count grew past baseline
 *   node keystone-ratchet.mjs --update   # write the current counts as the new baseline
 *   node keystone-ratchet.mjs --list     # print current counts + offending files
 *
 * Tune CHECKS and the baseline for the project; keep the baseline committed. These are heuristic
 * line scans (not a full parser) — semgrep (enforce/semgrep) is the precise companion; the
 * ratchet exists so even a project without semgrep in CI still can't get worse.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASELINE = path.join(ROOT, "keystone-ratchet.baseline.json");
const SKIP_DIRS = new Set(["node_modules", ".git", ".next", "dist", "build", "coverage", ".turbo"]);

const CHECKS = [
  {
    id: "inline-role-as-authority",
    exts: [".ts", ".tsx", ".js"],
    dirs: ["app/api", "pages/api", "src/server", "lib/server"],
    re: /\.role\s*===?\s*["'`]/,
  },
  { id: "select-star-to-surface", exts: [".ts", ".tsx", ".js"], dirs: ["app", "src", "lib", "pages"], re: /\.select\(\s*["'`]\*["'`]\s*\)/ },
  { id: "direct-status-update", exts: [".ts", ".tsx", ".js"], dirs: ["app", "src", "lib", "pages"], re: /\.update\(\s*\{[^}]*\bstatus\b\s*:/ },
  {
    id: "pii-in-logs",
    exts: [".ts", ".tsx", ".js"],
    dirs: ["app", "src", "lib", "pages"],
    re: /(?:logger|log|console)\.\w+\([^)]*\b(?:email|ssn|firstName|lastName|dob|dateOfBirth|phone)\b\s*:/,
  },
  // Whole-file check: a migration that creates a public table but never enables RLS.
  { id: "migration-table-without-rls", exts: [".sql"], dirs: ["supabase/migrations", "migrations"], fileLevel: true,
    test: (text) => /create\s+table/i.test(text) && !/enable\s+row\s+level\s+security/i.test(text) },
];

function walk(dir, acc = []) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return acc; }
  for (const e of entries) {
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name), acc); }
    else acc.push(path.join(dir, e.name));
  }
  return acc;
}

function inDirs(rel, dirs) { return dirs.some((d) => rel === d || rel.startsWith(d + "/")); }

function run() {
  const counts = {};
  const hits = {};
  for (const c of CHECKS) { counts[c.id] = 0; hits[c.id] = []; }
  const files = walk(ROOT);
  for (const file of files) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    const ext = path.extname(file);
    let text = null;
    for (const c of CHECKS) {
      if (!c.exts.includes(ext)) continue;
      if (!inDirs(rel, c.dirs)) continue;
      if (text === null) { try { text = fs.readFileSync(file, "utf8"); } catch { text = ""; } }
      if (c.fileLevel) {
        if (c.test(text)) { counts[c.id]++; hits[c.id].push(rel); }
      } else {
        const lines = text.split("\n");
        lines.forEach((ln, i) => { if (c.re.test(ln)) { counts[c.id]++; hits[c.id].push(`${rel}:${i + 1}`); } });
      }
    }
  }
  return { counts, hits };
}

const mode = process.argv[2];
const { counts, hits } = run();

if (mode === "--update") {
  fs.writeFileSync(BASELINE, JSON.stringify(counts, null, 2) + "\n");
  console.log("Keystone ratchet baseline written:", counts);
  process.exit(0);
}
if (mode === "--list") {
  for (const id of Object.keys(counts)) {
    console.log(`\n${id}: ${counts[id]}`);
    hits[id].slice(0, 50).forEach((h) => console.log("  " + h));
  }
  process.exit(0);
}

let baseline = {};
if (fs.existsSync(BASELINE)) baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8"));
else { console.error("No keystone-ratchet.baseline.json. Run: node keystone-ratchet.mjs --update"); process.exit(2); }

let failed = false;
for (const id of Object.keys(counts)) {
  const base = baseline[id] ?? 0;
  if (counts[id] > base) {
    failed = true;
    console.error(`FAIL ${id}: ${counts[id]} > baseline ${base} (a NEW violation landed)`);
    hits[id].slice(0, 20).forEach((h) => console.error("   " + h));
  } else if (counts[id] < base) {
    console.log(`good  ${id}: ${counts[id]} < ${base} — run --update to lower the baseline`);
  } else {
    console.log(`ok    ${id}: ${counts[id]}`);
  }
}
process.exit(failed ? 1 : 0);
