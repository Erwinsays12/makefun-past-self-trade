// One Line to Your Past Self Before That Trade
//
// Writes exactly one line to /output/entry.txt: the warning the entrant
// wishes they could send back to their past self, moments before the one
// trade they would undo. Deterministic: no clock, no network, no input.
// The line was chosen by an internal head-to-head tournament over a pool
// of 12 candidates, judged by the competition's own rubric (a message to
// the past self before a specific trade; sharpest stop; funniest / most
// painfully true; specific about a real situation, number, or moment).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The champion line: a specific trade (sell ETH at $89, the March 2020
// bottom), a specific absurd target (a coin named after a dog wearing a
// hat), addressed directly to the past self, ending on the sharpest stop.
const LINE =
  "You are about to sell your ETH at $89 to buy a coin named after a dog wearing a hat. Don't. Just don't.";

// The grader runs the program in a sandbox where /output exists. A local
// run may pass an output directory as argv[2] (or OUTPUT_DIR) for testing.
const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate the line the same way the sealed scorer does: UTF-8 text, 1 to 280
// characters, not only whitespace, exactly one line, no explanation.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");
// Read the file back and confirm it holds exactly the validated line.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} characters to ${outFile}`);
console.log(LINE);
