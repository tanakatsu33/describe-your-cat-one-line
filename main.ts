import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "He murdered exactly one houseplant, framed the dog with a single paw-print, and now sleeps sixteen hours a day like he pays the mortgage.";

const characterCount = Array.from(entry).length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error("Entry must contain 1 to 200 characters.");
}
if (/[\r\n\u000b\u000c\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line without line-break characters.");
}

const outputPath = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR + "/entry.txt"
  : "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
// Write only the entry itself: the output must not have a trailing newline.
writeFileSync(outputPath, entry, "utf8");
