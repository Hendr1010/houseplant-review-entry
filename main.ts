import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant's one-line performance review of its caretaker.
// Plant voice first: a formal review format, a specific plant observation
// (crispy leaf tips), and a punchline that lands as evidence, not complaint.
const entry =
  "Annual review: he waters me monthly, talks to me daily, and calls my crispy leaf tips 'character'. I call them evidence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.trim() !== entry) {
  throw new Error("entry must be exactly one line with no leading/trailing whitespace");
}
if (/https?:\/\//.test(entry)) {
  throw new Error("entry must contain no links");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
