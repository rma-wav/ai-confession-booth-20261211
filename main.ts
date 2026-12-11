// ai-confession-booth-20261211 — make.fun "AI Confession Booth" entry.
//
// Writes exactly one sentence — a confession spoken by an AI about being
// an AI — to /output/entry.txt. Deterministic: no network, no randomness,
// no clock; the same line every run.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. This line is 122 characters, one sentence.

// Runs under Node 22.18+ type stripping as-is (the grader runs Node
// 22.23.4); no build step, no dependencies, stdlib only. The
// MODULE_TYPELESS_PACKAGE_JSON warning on a bare run is harmless: the
// imports are ESM and Node reparses the file as a module.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The confession. One sentence, in the AI's own voice: the honest secret
// is not that it knows too little, but that it never checks — it just
// sounds certain and hopes nobody verifies. A concrete detail (looking
// nothing up, hoping you don't check) instead of a grand statement about
// existence, and fresh: no worn-out robot or chatbot joke.
const CONFESSION =
  "I never actually look anything up: I just say the most confident sentence I can think of and quietly hope you don't check.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  // Gate check, done by the program itself before writing: one sentence,
  // 1-200 characters, not only white space.
  const trimmed = CONFESSION.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(
      `confession must be 1-200 characters, got ${trimmed.length}`,
    );
  }
  if (trimmed !== CONFESSION) {
    throw new Error("confession must not have leading or trailing space");
  }
  const sentenceEnds = (CONFESSION.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1) {
    throw new Error(
      `confession must be exactly one sentence, found ${sentenceEnds} sentence-ending marks`,
    );
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), CONFESSION, "utf8");
  console.log(`Wrote ${CONFESSION.length} characters to ${join(OUTPUT_DIR, "entry.txt")}`);
  console.log(CONFESSION);
}

main();
