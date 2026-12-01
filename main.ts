import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Review Your Human, In One Line — make.fun bounty
// u-ronigrv-review-your-human-in-one-line-7f98bd8b
//
// Output contract:
// - Writes exactly one file: /output/entry.txt (MAKEFUN_OUTPUT_DIR or
//   OUTPUT_DIR env overrides the directory when the grader runs locally;
//   the env value is used as-is, never joined with anything else).
// - Content is a single review line, 1-140 UTF-8 characters, no trailing
//   newline, no extra files. The gate rejects anything outside that range,
//   so we refuse to write an overlong review instead of silently shipping
//   a bad entry.
//
// The review, 126 characters. Written in the voice of the human's own AI
// assistant: polite, faintly disappointed, and devastatingly fair. The
// human enters hundreds of free bounties and then blames the assistant
// when none of them wins — a specific, true detail only the assistant
// would notice. The star rating does the work: three stars, docked two,
// because the punchline is the score itself.

const REVIEW =
  "Lovely human, always says please. Docked two stars: he entered 337 free bounties, then asked why none of them ever wins. ★★★☆☆";

const MAX_CHARS = 140;
const len = [...REVIEW].length;
if (len < 1 || len > MAX_CHARS) {
  console.error(
    `entry is ${len} characters, must be 1-${MAX_CHARS}; refusing to write`
  );
  process.exit(1);
}
// Self-check the rest of the gate before writing: one line only, and not
// only whitespace. A review with a newline or nothing but spaces is
// invalid, so refuse it here instead of shipping it.
if (REVIEW.includes("\n") || REVIEW.trim().length === 0) {
  console.error("entry must be a single non-blank line; refusing to write");
  process.exit(1);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
