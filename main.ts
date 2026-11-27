// news-image-20261127 — "Sum up 27 November's world news in one image".
// The entry image is drawn once and shipped in this repository as entry.png;
// this program simply copies it to the grader's output directory, so both
// runs write byte-identical files.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "entry.png");
// Fail loudly instead of writing a partial output when the image is missing.
if (!existsSync(source)) {
  throw new Error(`entry.png not found next to main.ts (${source})`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
