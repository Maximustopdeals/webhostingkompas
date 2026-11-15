import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  distDir: process.env.NEXT_BUILD_DIR || "dist",
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
