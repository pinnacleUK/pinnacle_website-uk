import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    // Facebook post images (Phase 5 feed).
    remotePatterns: [{ protocol: "https", hostname: "**.fbcdn.net" }],
  },
  turbopack: {
    // Pin the project root (a stray lockfile in the user folder confuses detection).
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
