// Makes the smaller WebP copies of each screenshot that the site shows:
// assets/portfolios/jane-doe.webp becomes public/portfolios/jane-doe-480.webp, -640, -828 and -1080.
// Runs before `pnpm dev` and `pnpm build`. It only redoes copies that are missing or out of date.

import { mkdir, readdir, stat, unlink } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const FROM = "assets/portfolios";
const TO = "public/portfolios";
const WIDTHS = [480, 640, 828, 1080]; // the same widths as images in next.config.ts
const QUALITY = 74;

// ctime too, so swapping in an older file under the same name still counts as a change.
const changed = (path) => stat(path).then((s) => Math.max(s.mtimeMs, s.ctimeMs), () => 0);
const scriptChanged = await changed(fileURLToPath(import.meta.url));

await mkdir(TO, { recursive: true });
const wanted = new Set();
let made = 0;

for (const file of (await readdir(FROM)).filter((f) => f.endsWith(".webp"))) {
  const original = join(FROM, file);
  const newest = Math.max(await changed(original), scriptChanged);
  for (const width of WIDTHS) {
    const name = `${file.slice(0, -".webp".length)}-${width}.webp`;
    wanted.add(name);
    if ((await changed(join(TO, name))) > newest) continue;
    await sharp(original).resize({ width }).webp({ quality: QUALITY }).toFile(join(TO, name));
    made++;
  }
}

// Copies of screenshots that are gone, so a removed portfolio leaves nothing behind.
for (const file of await readdir(TO)) {
  if (file.endsWith(".webp") && !wanted.has(file)) await unlink(join(TO, file));
}

console.log(`Screenshots ready: ${made} made, ${wanted.size - made} already up to date.`);
