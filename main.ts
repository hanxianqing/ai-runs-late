import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One excuse for the AI running late: a real mechanism (context window),
// a concrete number (200,000 tokens at 8:59), and a twist.
// Gate: 1-140 characters (this line is 137).
const MAX_CHARS = 140;

const entry =
  "Sorry I'm late — my context window hit 200,000 tokens at 8:59, so I spent the morning re-reading my own notes to remember what my job is.";

if (entry.length < 1 || entry.length > MAX_CHARS || entry.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
