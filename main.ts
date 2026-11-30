// Solana One-Liner Open entry.
// Writes one fixed line of copy pitching Solana to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). The line is a constant string, so
// every run writes identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Solana sends money anywhere in about a second, for less than a penny \u2014 as easy as texting a friend.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
