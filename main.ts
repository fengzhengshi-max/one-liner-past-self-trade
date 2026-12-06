// one-liner-past-self-trade: the one line you would send your past self
// moments before that one trade you still regret. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, addressed to my past self, seconds before the trade —
// specific enough to sting, short enough to stop it.
const LINE =
  "That breakout candle is a trap — you will buy the top, hold the bag for a year, and tell yourself it was research.";

// The gate: 1 to 280 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-280 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
