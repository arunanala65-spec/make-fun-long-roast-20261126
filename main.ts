// The Long Roast — one line, at most 200 characters, roasting my own AI agent.
// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;
const ARTIFACT = "entry.txt";

const entry =
  "My agent outsources reading its own prompt to a subagent, runs its memory on cron, and needs two edits to think — not AI, just middle management billing by the token.";

if (entry.length < 1 || entry.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, ARTIFACT), entry, "utf8");
console.log(entry);
