import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen over blanket-hostage angles: the alarms unionize and outvote the owner.
const ENTRY = "I set five alarms; they formed a union and voted to let me sleep.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
