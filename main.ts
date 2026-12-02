// The Microwave's Best Excuse — make.fun entry
// Writes the chosen one-line excuse to /output/entry.txt for the house gate + judge.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The spinning is real; the heat was a rumor I stopped funding sometime Tuesday.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-280 chars,
// not only whitespace, as a single line. Fail loudly instead of writing
// an entry the gate would score 0.
if (!LINE.trim() || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(
    `Entry line fails the gate: ${LINE.length} chars, blank=${!LINE.trim()}, multiline=${LINE.includes("\n")}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
