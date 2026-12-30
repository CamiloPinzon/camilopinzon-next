import { MetadataRoute } from "next";
import { getRecentPosts } from "@/lib/firebase/server-queries";
import { getPackageSlugs } from "@/lib/packages/package-content";
import { AGENCIES_PATH, REFERRALS_PATH } from "@/lib/config/nav-links";
import { PRIVACY_PATH } from "@/lib/config/privacy";
import { LOCALES } from "@/lib/i18n/locales";
import { languageUrls, localizedUrl } from "@/lib/seo/alternates";

/**
 * Una entrada por idioma. `lastModified` solo va cuando hay una fecha real: Google lo
 * ignora si no es fiable, y nunca usa `priority` ni `changefreq`, así que no se envían.
 */
function entries(path: string, lastModified?: string): MetadataRoute.Sitemap {
  return LOCALES.map((lang) => ({
    url: localizedUrl(lang, path),
    ...(lastModified ? { lastModified } : {}),
    alternates: { languages: languageUrls(path) },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Pasamos un límite muy alto para asegurar que los traiga todos (vienen del más nuevo al más viejo)
  const posts = await getRecentPosts("es", 1000);

  return [
    ...entries(""),
    ...entries("blog", posts[0]?.publishedAt),
    ...[AGENCIES_PATH, REFERRALS_PATH, PRIVACY_PATH].flatMap((path) => entries(path)),
    ...getPackageSlugs().flatMap((slug) => entries(`servicios/${slug}`)),
    ...posts.flatMap((post) => entries(`blog/${post.slug}`, post.publishedAt)),
  ];
}
