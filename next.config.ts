import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Screenshots are stored at 1600x1200, so nothing larger is ever useful.
  images: { deviceSizes: [480, 640, 828, 1080, 1280, 1600] },
};

export default nextConfig;
