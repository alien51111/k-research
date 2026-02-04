import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
        port: "",
        pathname: "/**",
      },
    ],
    domains: ["localhost", "127.0.0.1", "storage.googleapis.com"],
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
};

export default withPayload(nextConfig);
