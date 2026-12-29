import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Profile photos up to 5 MB go through a Server Action (default limit 1 MB).
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
  // Bottom-left is the sidebar's collapse button (ADR-0014).
  devIndicators: { position: "bottom-right" },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
