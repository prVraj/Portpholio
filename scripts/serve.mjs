// `pnpm start`: serves the built site (out/, written by `pnpm build`) the way Vercel does, so you can
// check it before pushing: the headers from vercel.json, and the 404 page for anything missing.
// To use another port: PORT=3001 pnpm start

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";

const ROOT = join(process.cwd(), "out");
const PORT = Number(process.env.PORT) || 3000;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

const isFile = (path) => stat(path).then((s) => s.isFile(), () => false);

if (!(await isFile(join(ROOT, "index.html")))) {
  console.error("There is no built site yet. Run `pnpm build` first.");
  process.exit(1);
}

// Sources in vercel.json, such as "/(.*)", are already regular expressions.
const vercel = JSON.parse(await readFile("vercel.json", "utf8"));
const headers = vercel.headers.map((rule) => [new RegExp(`^${rule.source}$`), rule.headers]);

function readPath(url) {
  try {
    return decodeURIComponent(new URL(url, "http://localhost").pathname);
  } catch {
    return null;
  }
}

const server = createServer(async (req, res) => {
  const path = readPath(req.url);
  const base = path && normalize(join(ROOT, path));
  if (!base || !(base + sep).startsWith(ROOT + sep)) return res.writeHead(400).end();

  for (const [source, list] of headers) {
    if (source.test(path)) for (const { key, value } of list) res.setHeader(key, value);
  }

  // Pages have no .html in their address: /about is out/about.html.
  for (const file of path === "/" ? [join(ROOT, "index.html")] : [base, `${base}.html`]) {
    if (!(await isFile(file))) continue;
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
    return res.end(req.method === "HEAD" ? undefined : await readFile(file));
  }
  res.writeHead(404, { "Content-Type": TYPES[".html"] });
  res.end(req.method === "HEAD" ? undefined : await readFile(join(ROOT, "404.html")));
});

server.on("error", (error) => {
  if (error.code !== "EADDRINUSE") throw error;
  console.error(`Port ${PORT} is already in use. Try another one: PORT=${PORT + 1} pnpm start`);
  process.exit(1);
});
server.listen(PORT, () => console.log(`Built site on http://localhost:${PORT}`));
