import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is required");
}

writeFileSync(
  join(outDir, "entry.txt"),
  "Forty minutes on \"I'm fine.\" The page asked, \"Are you still there?\"",
);
