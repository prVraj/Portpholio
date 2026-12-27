import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `pnpm build` writes the whole site to out/ as plain files, so nothing runs on a server.
  // Plain files can't set their own headers: those live in vercel.json.
  output: process.env.NODE_ENV === "development" ? undefined : "export",
  poweredByHeader: false,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    // Every width here needs a copy from scripts/shots.mjs, so change both together.
    deviceSizes: [640, 828, 1080],
    imageSizes: [480],
  },
};

export default nextConfig;
