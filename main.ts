// Sell Sunscreen to a Vampire — make.fun entry.
// Writes the one-line entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE_A = "SPF 5000: the only sunscreen with a money-back guarantee — ";
const LINE_B = "if you burst into flames, your next bottle is free.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B, "utf8");
