// One Line: The Moon's Review of Earth (redo V2, fresh build)
// The Moon reviews Earth the way a tired worker reviews a bad employer:
// a star rating, one specific complaint, then the verdict.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review. Rating first, then the complaint, then the verdict.
const LINE =
  "One star. Four billion years pulling your tides for free, and nobody ever said thanks. Would not orbit again.";

// Where the entry goes. The grader mounts /output; locally an override
// lets the same program be tested without root access.
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// The gate: one line, 1 to 140 characters, not only whitespace.
function isValid(line: string): boolean {
  return line.length >= 1 && line.length <= 140 && line.trim().length > 0;
}

function main(): void {
  if (!isValid(LINE)) {
    throw new Error(`entry line fails the gate (${LINE.length} chars)`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
