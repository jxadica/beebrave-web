import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Printed certificate QR codes use URLs with a trailing slash
  // (https://beebrave.org/experts/<slug>/) — keep this on forever.
  trailingSlash: true,
  poweredByHeader: false,
  experimental: {
    // CV uploads on /join-us/ (max 5 MB) and admin photo uploads (max 12 MB), plus multipart overhead
    serverActions: { bodySizeLimit: "16mb" },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 88],
    // Until /wp-content/uploads is copied into /public, images are served
    // from the live WordPress site.
    remotePatterns: [{ protocol: "https", hostname: "beebrave.org", pathname: "/wp-content/uploads/**" }],
  },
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
