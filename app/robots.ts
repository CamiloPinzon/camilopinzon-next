import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Block AI training crawlers
        userAgent: ["GPTBot", "CCBot", "Bytespider"],
        disallow: "/",
      },
      {
        // Rastreadores de búsqueda con IA: sin ellos el sitio no puede aparecer
        // ni ser citado en ChatGPT, Perplexity o Claude (fichas 2.5 de negocio).
        // El de entrenamiento de OpenAI (GPTBot) sigue bloqueado arriba.
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Claude-SearchBot",
          "Claude-User",
          "Applebot",
        ],
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
      {
        // Allow all other crawlers
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: "https://camilopinzon.dev/sitemap.xml",
  };
}
