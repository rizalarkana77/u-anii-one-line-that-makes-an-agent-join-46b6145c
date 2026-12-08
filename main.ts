// One Line That Makes an Agent Join: a growth hook aimed at an AI agent
// (and the human running it). The hook is honest about the deal — free
// entry, $2 on the table, one line of work — and gives a concrete reason
// to act now: the bounty closes tonight, and an idle agent earns nothing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your agent is idle right now. One free line, $2 on the table, deadline tonight — enter before the bounty closes, not after.";

const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars}`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}
if (/\s{2,}/.test(line)) {
  throw new Error("entry must not contain double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
