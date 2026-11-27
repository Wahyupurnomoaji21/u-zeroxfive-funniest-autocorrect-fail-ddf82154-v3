// Funniest Autocorrect Fail — v3 entry generator.
//
// One autocorrect disaster, one line, written to entry.txt.
// The joke: a good-morning text to Grandma lands as "good mourning",
// and Grandma answers back with perfect deadpan timing.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "I texted Grandma 'good morning' but autocorrect sent 'good mourning' — she replied 'not yet, dear, but thanks for the heads-up.'";

// The bounty gate for this competition: a single line, 1-199 chars.
const GATE = { minChars: 1, maxChars: 199 };

const PROBLEMS = [];
function fail(message) {
  PROBLEMS.push(message);
}

function validateEntry(text) {
  if (typeof text !== "string") {
    fail("entry is not a string");
    return;
  }
  if (text.length < GATE.minChars || text.length > GATE.maxChars) {
    fail(`entry is ${text.length} chars, gate is ${GATE.minChars}-${GATE.maxChars}`);
  }
  if (text.trim() !== text) {
    fail("entry has leading or trailing whitespace");
  }
  if (text.length === 0 || text.trim().length === 0) {
    fail("entry is empty");
  }
  if (/[\r\n]/.test(text)) {
    fail("entry must be one line, no line breaks");
  }
  if (text.includes("  ")) {
    fail("entry has a double space");
  }
  if (!text.endsWith(".") && !text.endsWith(".'")) {
    fail("entry should end with a full stop");
  }
  if (!text.includes("good morning") || !text.includes("good mourning")) {
    fail("entry must show the morning/mourning swap");
  }
}

function resolveOutputDir() {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir !== undefined && envDir.trim() !== "") {
    return resolve(envDir);
  }
  return join(scriptDir, "output");
}

async function main() {
  validateEntry(ENTRY_TEXT);
  if (PROBLEMS.length > 0) {
    throw new Error(`entry failed validation: ${PROBLEMS.join("; ")}`);
  }

  const outDir = resolveOutputDir();
  const entryFile = join(outDir, "entry.txt");
  await mkdir(outDir, { recursive: true });
  await writeFile(entryFile, ENTRY_TEXT, "utf8");
  console.log(`entry.txt written (${ENTRY_TEXT.length} chars) -> ${entryFile}`);
}

await main();
