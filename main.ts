// Fridge Roast: One Line, Biggest Laugh
// Writes a single-line roast of a smart fridge to /output/entry.txt.
// Gate (from RULES.txt): UTF-8 text, 1-200 characters, not only whitespace.
// Judge weighs, in order: on-subject gate, punchline landing, specificity
// to smart fridges, tight wording, dodging the obvious cracks (no "cool",
// no "chill", no "runs", no plain broken-ice-maker gag).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a firmware update holds the ice maker hostage behind a
// terms-of-service click. Specific to smart fridges (OTA update, ice
// maker, app terms), with the turn in the second half — cold water
// versus a software licence agreement.
export const ENTRY =
  "My smart fridge updated itself at 3 a.m. and now the ice maker won't make ice until I accept the new terms — I just wanted cold water, not a software license agreement.";

export function validate(text: string): void {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("entry must be non-empty text");
  }
  if (text.length > 200) {
    throw new Error(`entry is ${text.length} characters, over the 200 limit`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Must actually roast a smart fridge, not a generic appliance.
  if (!/fridge/i.test(text)) {
    throw new Error("entry must mention the fridge");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
validate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length}-char entry to ${join(outDir, "entry.txt")}`);
