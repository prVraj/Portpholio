// Draws the dithered squares behind the heading: app/dither-light.png and app/dither-dark.png.
// One pixel is one square; the CSS scales it up and cuts the gaps between squares.
// The blues come from app/globals.css, so run `pnpm dither` again after changing them.

import { readFileSync, writeFileSync } from "node:fs";
import { crc32, deflateSync } from "node:zlib";

const COLUMNS = 320; // 1920px wide at 6px a square, then it repeats
const ROWS = 24;
const SOLID_ROWS = 8; // full strength; phones skip these, so their fade is as long

// Weakest to strongest: a step of the blue scale and how opaque it is.
const themes = {
  light: [[50, 0.55], [50, 1], [100, 0.8], [100, 1], [150, 1], [200, 1]],
  dark: [[950, 0.25], [950, 0.4], [950, 0.6], [900, 0.6], [850, 0.65], [800, 0.7]],
};

const css = readFileSync("app/globals.css", "utf8");
const blue = (step) => {
  const hex = css.match(new RegExp(`--blue-${step}: #([0-9a-f]{6});`))[1];
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
};

// The same random number for the same square every time, so the picture never changes on its own.
function random(x, y, seed) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32;
}

const smooth = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;

// Soft patches `size` squares wide that wrap around, so the picture repeats without a seam.
function patches(x, y, size, seed) {
  const [cx, cy] = [Math.floor(x / size), Math.floor(y / size)];
  const [tx, ty] = [smooth(x / size - cx), smooth(y / size - cy)];
  const at = (i, j) => random((cx + i) % (COLUMNS / size), cy + j, seed);
  return mix(mix(at(0, 0), at(1, 0), tx), mix(at(0, 1), at(1, 1), tx), ty);
}

function level(x, y, levels) {
  const fade = 1 - Math.max(0, y - SOLID_ROWS) / (ROWS - SOLID_ROWS);
  const patch = 0.65 * patches(x, y, 20, 1) + 0.35 * patches(x, y, 8, 2);
  const strength = fade * mix(0.1, 1, smooth(patch));
  const value = strength * levels + (random(x, y, 3) - 0.5) * 1.6 - (1 - fade) * 0.6;
  return Math.min(levels, Math.max(0, Math.round(value)));
}

function png(width, height, palette, pixels) {
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length);
    body.copy(out, 4);
    out.writeUInt32BE(crc32(body), body.length + 4);
    return out;
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 3], 8); // 8 bits a pixel, colours from a palette
  return Buffer.concat([
    Buffer.from("\x89PNG\r\n\x1a\n", "latin1"),
    chunk("IHDR", header),
    chunk("PLTE", Buffer.from(palette.flatMap((c) => c.slice(0, 3)))),
    chunk("tRNS", Buffer.from(palette.map((c) => c[3]))),
    chunk("IDAT", deflateSync(pixels, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

for (const [theme, steps] of Object.entries(themes)) {
  const palette = [
    [0, 0, 0, 0],
    ...steps.map(([step, opacity]) => [...blue(step), Math.round(opacity * 255)]),
  ];
  const rows = Array.from({ length: ROWS }, (_, y) => [
    0,
    ...Array.from({ length: COLUMNS }, (_, x) => level(x, y, steps.length)),
  ]);
  writeFileSync(`app/dither-${theme}.png`, png(COLUMNS, ROWS, palette, Buffer.from(rows.flat())));
}
