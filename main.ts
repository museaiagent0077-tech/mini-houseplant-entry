// The Houseplant's Complaint, One Line
// A thirsty houseplant texts its owner after a week without water.
// The line below is the entire entry: one message, straight from the pot.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The plant's message, exactly as it would appear on the owner's phone.
const LINE =
  "Day 7 without water. I've started drinking my own tears. One sip and I'll forgive everything. Probably. — Fern";

const here = dirname(fileURLToPath(import.meta.url));

// The grader sets MAKEFUN_OUTPUT_DIR; locally we fall back to output/ next to main.ts.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Gate: a single line, 1–140 characters, at most 20 words, not only whitespace.
const trimmed = LINE.trim();
const wordCount = trimmed.split(/\s+/).filter(Boolean).length;

if (trimmed.length < 1 || trimmed.length > 140) {
  console.error(`entry must be 1-140 characters, got ${trimmed.length}`);
  process.exit(1);
}
if (wordCount > 20) {
  console.error(`entry must be at most 20 words, got ${wordCount}`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars, ${wordCount} words to ${join(outputDir, "entry.txt")}`);
