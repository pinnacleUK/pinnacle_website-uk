import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    // Facebook post images (Phase 5 feed).
    remotePatterns: [{ protocol: "https", hostname: "**.fbcdn.net" }],
  },
  // Pin the project root for file tracing (standalone output on the host).
  outputFileTracingRoot: import.meta.dirname,
  turbopack: {
    // Pin the project root (a stray lockfile in the user folder confuses detection).
    root: import.meta.dirname,
  },
};

export default nextConfig;
