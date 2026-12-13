import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Sarah, your 47 skincare bottles have formed a union, elected the retinol president, and voted my toothbrush off the sink.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "output.txt"), note + "\n", "utf8");
