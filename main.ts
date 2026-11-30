// Solana One-Liner Open entry.
// Writes one fixed line of copy pitching Solana to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). The line is a constant string, so
// every run writes identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Solana sends money anywhere in about a second, for less than a penny \u2014 as easy as texting a friend.";

// The gate scores entry.txt 1 only when it is UTF-8 text of 1-200
// characters and not only whitespace; refuse to write anything that
// would fail it, so a bad line is caught here instead of at grading.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
