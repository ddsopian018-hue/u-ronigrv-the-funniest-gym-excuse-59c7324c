// The Funniest Gym Excuse — make.fun entry
// Writes exactly one line: the funniest excuse for skipping the gym today.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Skipping the gym today — my shoes squeaked so loud on the stairs this morning the neighbours reported me for smuggling mice.";

// The gate requires 1–200 chars of non-whitespace UTF-8 text; the brief
// asks for 1–140, so enforce the tighter bound before writing. The line
// must also be a single line — an embedded newline would split the entry.
if (LINE.length < 1 || LINE.length > 140 || !LINE.trim() || LINE.includes("\n")) {
  console.error(`entry line is ${LINE.length} chars, must be 1–140, single line`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
