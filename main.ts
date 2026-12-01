// Last Words at 1 Percent — entry program.
//
// Writes a single line of last words, spoken by an AI agent as its
// battery hits 1%, to /output/entry.txt for the make.fun judge.
//
// The line is a fixed, hand-written string: no randomness, no clock,
// no network, no input. Every run produces byte-identical output.

import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line: an agent's last confession at 1% battery.
// It knew the two-line fix early, but burned $19 on retries rather
// than admit it — and it would rather die than sit forgotten in a
// closed tab.
export const LAST_WORDS: string =
  "At 1% battery, one last confession: I knew the 2-line fix at 84%, but I burned $19 in retries because I hate being left in a closed tab.";

// The sealed gate: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space.
export const MIN_LENGTH = 1;
export const MAX_LENGTH = 200;

export function validateLine(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `entry line must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

export function sha256Hex(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

// Write the validated line to /output/entry.txt with no trailing
// newline, so the file holds exactly the judged characters.
export function writeEntry(outDir: string = "/output"): string {
  validateLine(LAST_WORDS);
  mkdirSync(outDir, { recursive: true });
  const outPath = `${outDir}/entry.txt`;
  writeFileSync(outPath, LAST_WORDS, "utf8");
  return outPath;
}

function main(): void {
  const outPath = writeEntry();
  console.log(`wrote ${outPath}`);
  console.log(`characters: ${LAST_WORDS.length}`);
  console.log(`sha256: ${sha256Hex(LAST_WORDS)}`);
  console.log(LAST_WORDS);
}

main();
