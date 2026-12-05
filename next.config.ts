import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
      // Redirection de l'ancienne page "Qui suis-je" vers la nouvelle page
      {
        source: "/qui-suis-je",
        destination: "/decouvrir-claie",
        permanent: true,
      },
      // Redirection de l'ancienne page "Réserver" vers contact
      {
        source: "/reserver",
        destination: "/contact",
        permanent: true,
      },
      // Les anciennes pages supprimées redirigent vers l'accueil
      {
        source: "/accompagnements-soins",
        destination: "/",
        permanent: true,
      },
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
      {
        source: "/clickandgo/guerison",
        destination: "/",
        permanent: true,
      },
      {
        source: "/clickandgo/aufildesoi",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
