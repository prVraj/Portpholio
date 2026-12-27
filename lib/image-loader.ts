"use client";

/** Points next/image at the ready-made copies from scripts/shots.mjs: /portfolios/jane-doe becomes /portfolios/jane-doe-640.webp. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `${src}-${width}.webp`;
}
