import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// JSON Cleanup Sprint: the entry text is the JavaScript program itself (gate 1-1000).
// Design: one pass into a Map keeps the FIRST record per id (later
// duplicates, even with different data, are dropped); a numeric comparator
// (not subtraction, not string order) sorts negatives and large safe
// integers correctly; every field is preserved untouched; empty in,
// empty out; stdout carries exactly the resulting JSON array.
const PROGRAM = `const fs = require('fs');
// Read the whole JSON array of records from stdin.
const records = JSON.parse(fs.readFileSync(0, 'utf8'));
// One pass: keep only the first record seen for each id.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
// Sort survivors by ascending numeric id (negatives included).
const cleaned = [...firstById.values()]
  .sort((a, b) => (a.id > b.id) - (a.id < b.id));
// Write exactly the resulting JSON array, all fields preserved.
process.stdout.write(JSON.stringify(cleaned));
`;

if (PROGRAM.length < 1 || PROGRAM.length > 1000) {
  throw new Error(`entry length ${PROGRAM.length} outside 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PROGRAM, "utf8");
