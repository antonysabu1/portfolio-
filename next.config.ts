import type { NextConfig } from "next";
import path from "path";

const isDev = process.env.NODE_ENV !== "production";

// Content Security Policy. It ships as Report-Only first: the browser logs
// anything it would block in the console but nothing breaks. Browse Home,
// Projects and About on the deployed site with DevTools open. When the console
// shows no CSP violations, change the header key below from
// "Content-Security-Policy-Report-Only" to "Content-Security-Policy".
//
// 'unsafe-inline' for scripts is needed because Next injects inline scripts
// for hydration (removing it requires per-request nonces). 'unsafe-eval' is
// only added in development for React's debugging tools.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.simpleicons.org",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy-Report-Only", value: csp },
];

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  images: {
    // AVIF is usually 20 to 30 percent smaller than WebP. Browsers that do not
    // support it get WebP automatically.
    formats: ["image/avif", "image/webp"],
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
