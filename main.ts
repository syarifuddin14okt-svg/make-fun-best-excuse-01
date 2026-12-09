#!/usr/bin/env node
// Best Excuse Wins — make.fun text entry (Node 22+)
// Writes one sentence (max 140 characters) to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;

// Revision: replaced the muddled "parrot snoozing itself" ending with the
// clearer image of chasing the bird to snooze the reminder sounding inside it.
const entry =
  "My calendar reminder went off inside my neighbor's lost parrot, so I spent the morning following it around town trying to snooze it.";

if (entry.length === 0 || entry.length > LIMIT) {
  throw new Error(`Entry must be 1-${LIMIT} characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line");
}
const terminators = entry.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(entry)) {
  throw new Error("Entry must be exactly one sentence");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`${entry} (${entry.length}/${LIMIT} chars)`);
