import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/businesses/aerospace-defence",
        destination: "/businesses/brahm",
        permanent: true,
      },
      {
        source: "/businesses/energy",
        destination: "/businesses/brahm",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
