import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.dribbble.com",
      },
    ],
  },
  turbopack: {
    resolveAlias: {
      "tailwindcss": "./node_modules/tailwindcss",
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "tailwindcss": path.resolve("node_modules/tailwindcss"),
    };
    return config;
  },
};

export default nextConfig;
