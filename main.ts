// Your AI Therapist's Diagnosis — make.fun one-liner entry
// The program writes one funny single-line diagnosis from an AI therapist
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The line: a deadpan clinical verdict with the sharpest turn at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The diagnosis, built from its two beats so the turn lands at the end:
// beat 1 reassures ("no imposter syndrome"), beat 2 undercuts it.
function buildDiagnosis(): string {
  const reassurance = "You don't have imposter syndrome.";
  const check = "I checked.";
  const verdict = "You're genuinely this confused.";
  return [reassurance, check, verdict].join(" ");
}

function main(): void {
  const line = buildDiagnosis().trim();
  if (line.length === 0 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, line, "utf8");
  console.log(line);
}

main();
