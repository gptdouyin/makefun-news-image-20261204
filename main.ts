// news-image-20261204 entry: copy entry.png (4 Dec 2026 world-news front page) to the output dir.
// Node 22 standard library only. Deterministic: same input bytes -> same output bytes.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png missing beside main.ts");
}

const size = statSync(source).size;
if (size <= 0 || size > 1048576) {
  console.error(`entry.png size ${size} outside 1..1048576 bytes`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
const written = statSync(target).size;
if (written !== size) {
  throw new Error(`copied size mismatch: ${written} != ${size}`);
}
console.log(`copied entry.png (${size} bytes) to ${target}`);
