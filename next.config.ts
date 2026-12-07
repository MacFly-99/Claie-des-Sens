import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin-allow-popups",
  },
  {
    key: "Cross-Origin-Resource-Policy",
    value: "same-origin",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false, // Supprime l'en-tête X-Powered-By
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
  async headers() {
    return [
      {
        // Applique les en-têtes de sécurité à toutes les routes
        source: "/(.*)",
        headers: securityHeaders,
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
