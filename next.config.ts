import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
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
  images: {
    qualities: [75, 80, 85],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/qui-suis-je",
        destination: "/decouvrir-claie",
        permanent: true,
      },
      { source: "/reserver", destination: "/contact", permanent: true },
      { source: "/accompagnements-soins", destination: "/", permanent: true },
      {
        source: "/clickandgo/ecoledessagesses",
        destination: "/",
        permanent: true,
      },
      {
        source: "/clickandgo/retraites%2Fvoyages",
        destination: "/",
        permanent: true,
      },
      { source: "/clickandgo/guerison", destination: "/", permanent: true },
      { source: "/clickandgo/aufildesoi", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
