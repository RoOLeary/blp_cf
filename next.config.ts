import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/hire-me", destination: "/cv-resume", permanent: true },
      { source: "/en/hire-me", destination: "/cv-resume", permanent: true },
      { source: "/ga/hire-me", destination: "/ga/cv-resume", permanent: true },
      { source: "/nl/hire-me", destination: "/nl/cv-resume", permanent: true },
    ];
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
