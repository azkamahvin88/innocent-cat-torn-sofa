// One Image: The Cat Who Definitely Didn't Touch the Sofa.
// Copies the entry image (1024x1024 JPEG, under 1 MiB) to /output/entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const source = join(here, "entry.png");

mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
