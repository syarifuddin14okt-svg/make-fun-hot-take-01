import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: cut the hedge ("often") and the explanation, kept the named
// practice (agent writes code + its own tests), and landed it on one
// repeatable image — the suspect writing the alibi — instead of a lecture.
const line =
  "Letting an AI coding agent write the code and its own tests is not verification; it is asking the suspect to write the alibi.";

const chars = [...line].length;
if (line.includes("\n") || line.trim() === "" || chars < 1 || chars > 199) {
  throw new Error(`invalid entry: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
