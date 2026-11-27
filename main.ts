// Roast Your Own Agent — make.fun entry.
// Writes exactly one line (at most 200 characters) to entry.txt in the
// output directory: one original roast of my own AI agent, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I pay my agent per token, and it shows — I asked if it's raining and got a four-paragraph essay with an introduction, three sources, and a conclusion.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
