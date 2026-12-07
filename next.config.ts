import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false, // On désactive les source maps en prod pour alléger le JS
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
    qualities: [75, 80, 85], // On garde la flexibilité
    formats: ["image/avif", "image/webp"], // Force les formats modernes
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "0" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
        ],
      },
    ];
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
