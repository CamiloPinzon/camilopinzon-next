import { getTranslations } from "@/lib/i18n/translations";
import { buildOffer } from "@/lib/packages/package-prices";
import type { PackageContent } from "@/lib/packages/package-content";
import { SITE_URL } from "@/lib/constants";

/**
 * Datos estructurados de una página de paquete: el servicio con su precio,
 * la ruta de migas y las preguntas frecuentes que ya se ven en la página.
 * El proveedor apunta a la organización que define el inicio (home-json-ld).
 */
export function buildPackageJsonLd(
  lang: string,
  slug: string,
  content: PackageContent,
) {
  const t = getTranslations(lang);
  const pkg = t.services.items.find((item) => item.slug === slug);
  if (!pkg) return null;

  const es = lang === "es";
  const pageUrl = `${SITE_URL}/${lang}/servicios/${slug}`;
  const orgId = `${SITE_URL}/${lang}#organization`;
  const offer = buildOffer(slug, pageUrl);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: pkg.title,
        description: content.metaDescription,
        url: pageUrl,
        provider: { "@id": orgId, "@type": "ProfessionalService", name: "Camilo Pinzón" },
        areaServed: { "@type": "Country", name: "Colombia" },
        availableLanguage: ["es", "en"],
        ...(offer ? { offers: offer } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: es ? "Inicio" : "Home",
            item: `${SITE_URL}/${lang}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: es ? "Paquetes y precios" : "Packages and prices",
            item: `${SITE_URL}/${lang}#servicios`,
          },
          { "@type": "ListItem", position: 3, name: pkg.title, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: content.faq.map((entry) => ({
          "@type": "Question",
          name: entry.question,
          acceptedAnswer: { "@type": "Answer", text: entry.answer },
        })),
      },
    ],
  };
}
