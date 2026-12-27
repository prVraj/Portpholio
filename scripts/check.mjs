// `pnpm check`: looks for mistakes in data/portfolios.ts and assets/portfolios/.
// Runs before `pnpm dev` and `pnpm build`, and stops them if something is wrong.

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import ts from "typescript";

const LIST = "data/portfolios.ts";
const SHOTS = "assets/portfolios";

// Turn the TypeScript list into plain JavaScript, so any Node version can load it.
const { outputText } = ts.transpileModule(await readFile(LIST, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { portfolios } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

const files = (await readdir(SHOTS)).filter((f) => !f.startsWith("."));
const problems = [];
const seen = new Set();

for (const { slug, name, url } of portfolios) {
  if (seen.has(slug)) problems.push(`The slug "${slug}" is used more than once in ${LIST}. Each one must be different.`);
  seen.add(slug);

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    problems.push(`The slug "${slug}" (${name}) must be lowercase letters and numbers joined by single hyphens, such as "jane-doe".`);
  }
  if (!url.startsWith("https://") || !URL.canParse(url)) {
    problems.push(`The url for ${name} must be a full address starting with https://. It is "${url}".`);
  }
  if (!files.includes(`${slug}.webp`)) problems.push(`${name} has no screenshot. Add ${SHOTS}/${slug}.webp.`);
}

for (const file of files) {
  const path = join(SHOTS, file);
  if (!file.endsWith(".webp") || !seen.has(file.slice(0, -".webp".length))) {
    problems.push(`${path} isn't used by any portfolio. Delete it, or rename it to match a slug.`);
    continue;
  }
  const { format, width, height } = await sharp(path).metadata().catch(() => ({}));
  if (format !== "webp") problems.push(`${path} isn't a real WebP picture. Export it again as WebP.`);
  else if (width !== 1600 || height !== 1200) problems.push(`${path} is ${width}x${height}. It must be 1600x1200.`);
}

if (problems.length) {
  console.error(`\nStopped: ${problems.length} thing${problems.length === 1 ? "" : "s"} to fix.\n`);
  for (const problem of problems) console.error(`  - ${problem}`);
  console.error("");
  process.exit(1);
}
console.log(`Check passed: ${portfolios.length} portfolios, each with a screenshot.`);
