import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  sassOptions: {
    silenceDeprecations: ["legacy-js-api"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920], // Cap at 1920px
    minimumCacheTTL: 3600, // Reduced to 1 hour (was 1 year)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
    ],
  },
  webpack: (config, { dev }) => {
    // Suppress Sass deprecation warnings from third-party packages during build
    if (!dev) {
      config.stats = {
        ...config.stats,
        warningsFilter: [
          /Deprecation Warning.*@import.*@payloadcms/,
          /Sass @import rules are deprecated/,
        ],
      };
    }
    return config;
  },
  async headers() {
    return [
      {
        // Standard Next.js static asset caching
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache for public assets (fonts, images, icons)
        // This is a safer catch-all that avoids interfering with app routes
        source: "/:path*((?:svg|jpg|jpeg|png|webp|avif|otf|woff|woff2))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default withPayload(nextConfig);
