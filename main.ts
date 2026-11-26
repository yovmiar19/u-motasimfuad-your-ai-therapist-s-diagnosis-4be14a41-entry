// Your AI Therapist's Diagnosis — make.fun one-liner entry.
// Writes a single deadpan diagnosis line to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Three short clauses, in order: the reassurance, the check, the twist.
// The joke works because the final clause reverses the first one.
const clauses = [
  "You don't have imposter syndrome.",
  "I checked.",
  "You're genuinely this confused.",
];

const line = clauses.join(" ");

if (line.split("\n").length !== 1) {
  throw new Error("output must be exactly one line");
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`output must be 1-200 chars, got ${line.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line, "utf8");
console.log(line);
