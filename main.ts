import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Morning, genius — past-you set me for 5 a.m. and conveniently left no forwarding address for complaints.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1 to 140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (!text.includes("5 a.m.")) {
    throw new Error("entry must read as a 5 a.m. alarm clock text");
  }
}

checkGate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${[...line].length} characters)`);
