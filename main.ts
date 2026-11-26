// The Worst Pizza Topping — a make.fun bounty entry.
//
// One funny line pitching a terrible pizza topping. The program writes the
// exact entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// with no trailing newline, and echoes it to stdout with a newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 160 characters, well inside the 1-200 character gate.
const ENTRY =
  "Our new \u2018Toothpaste & Orange Juice\u2019 pizza pairs minty toothpaste with pulpy orange juice, so every bite tastes like the mistake you make every morning at 7 a.m.";

// Guard: the gate requires 1-200 characters of non-whitespace text on a
// single line, so also reject any newline sneaking into the entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
