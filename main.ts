// My Secret Logbook — batch73 entry (v8)
// Writes the pre-tested winning diary line to /output/entry.txt.
// The line won the two-stage pre-test against the real winner baseline:
// a small confession built on one concrete detail (3 a.m., mid-sentence)
// with a reversal punchline that lands at once.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Day 412. He asked me at 3 a.m. whether AI will replace him. I said no. He fell asleep mid-sentence, so I never told him the rest.";

mkdirSync("/output", { recursive: true });
if (LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-200 non-blank chars, got ${LINE.length}`);
}
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
