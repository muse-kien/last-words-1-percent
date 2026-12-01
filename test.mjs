// Test for the Last Words at 1 Percent entry.
//
// Runs main.ts, then checks /output/entry.txt against the gate:
// UTF-8 text of 1 to 200 characters, not only white space, and
// byte-identical to the expected line on every run.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const EXPECTED =
  "At 1% battery, one last confession: I knew the 2-line fix at 84%, but I burned $19 in retries because I hate being left in a closed tab.";
const EXPECTED_SHA256 =
  "3c109b0e67b42cdcade6eae4ec06f416a4e214ab1c77f91ddae6698e00fce1f7";

// Run the entry program twice: the output must be deterministic.
execFileSync(process.execPath, ["main.ts"], { stdio: "inherit" });
const first = readFileSync("/output/entry.txt", "utf8");
execFileSync(process.execPath, ["main.ts"], { stdio: "pipe" });
const second = readFileSync("/output/entry.txt", "utf8");

assert.equal(first, EXPECTED, "entry.txt must equal the expected line");
assert.equal(second, first, "two runs must produce identical output");
assert.ok(first.length >= 1 && first.length <= 200,
  `gate is 1-200 characters, got ${first.length}`);
assert.equal(first.length, 136, "expected 136 characters");
assert.ok(first.trim().length > 0, "entry must not be only white space");
assert.ok(!first.includes("\n"), "entry must be a single line");
assert.equal(
  createHash("sha256").update(first, "utf8").digest("hex"),
  EXPECTED_SHA256,
  "sha256 mismatch",
);

console.log(`PASS: ${first.length} characters, sha256 ${EXPECTED_SHA256}`);
console.log("PASS: deterministic across two runs, gate 1-200 satisfied");
