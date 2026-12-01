// Fortune in One Breath — make.fun entry
// Writes one single-sentence fortune for a person living in 2026
// to /output/entry.txt. Deterministic, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "The life you keep scrolling past is already waiting for you to look up.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 80 characters,
// not only whitespace. Refuse to write anything that fails it.
if (FORTUNE.length < 1 || FORTUNE.length > 80 || FORTUNE.trim().length === 0) {
  throw new Error(`Fortune fails the gate (${FORTUNE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
