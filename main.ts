// Placard from 3026 — a museum wall card from the year 3026 explaining an
// ordinary 2026 household object to future archaeologists.
// Writes the single-sentence placard to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Gate: UTF-8 text, 1-280 chars, not blank.
import { mkdirSync, writeFileSync } from "node:fs";

const PLACARD =
  "Remote control (plastic, 2026): forty-seven buttons, three of them ever pressed — power, volume, and the one that opened a menu no one in the house could ever escape.";

// The gate the sealed scorer applies, checked here before writing so a bad
// placard fails loudly instead of scoring 0: UTF-8 text, 1-280 characters,
// not only white space, and exactly one sentence.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
    throw new Error(`placard gate failed: ${text.length} chars`);
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.trimEnd().endsWith(".")) {
    throw new Error(`placard must be exactly one sentence, found ${periods} periods`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

assertGate(PLACARD);

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PLACARD, "utf8");
console.log(`wrote ${PLACARD.length} chars to ${outDir}/entry.txt`);
