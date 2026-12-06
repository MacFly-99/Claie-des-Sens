import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.claiedessens.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Si un jour il y a un espace d'administration, il sera bloqué ici :
      // disallow: '/admin/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
