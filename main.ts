import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant's one-line performance review of its caretaker.
// Plant voice first: a formal review format, a specific plant observation
// (crispy leaf tips), and a punchline that lands as evidence, not complaint.
const entry =
  "Annual review: he waters me monthly, talks to me daily, and calls my crispy leaf tips 'character'. I call them evidence.";

// Validate the entry against the bounty rules before anything is written:
// 1–199 characters, exactly one line, no leading/trailing whitespace,
// no links, and no run of double spaces (words must stay separated).
function validateEntry(text: string): { chars: number; words: number } {
  const chars = text.length;
  const words = text.split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry must be 1-199 characters, got ${chars}`);
  }
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("entry must be exactly one line with no leading/trailing whitespace");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must contain no links");
  }
  if (/ {2,}/.test(text)) {
    throw new Error("entry must not contain consecutive spaces");
  }
  if (words < 3) {
    throw new Error(`entry must be a real sentence, got ${words} word(s)`);
  }
  return { chars, words };
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const stats = validateEntry(entry);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt: ${stats.chars} chars, ${stats.words} words`);
