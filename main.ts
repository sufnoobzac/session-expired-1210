import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is required");
}

writeFileSync(
  join(outDir, "entry.txt"),
  "Forty minutes for \"I'm fine.\" The page answered, \"Are you still there?\"",
);
