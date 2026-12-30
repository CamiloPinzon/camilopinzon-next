import { getTranslations } from "@/lib/i18n/translations";
import { buildOffer } from "@/lib/packages/package-prices";
import { SITE_URL } from "@/lib/constants";

export function buildHomeJsonLd(lang: string) {
  const t = getTranslations(lang);
  const es = lang === "es";
  const orgId = `${SITE_URL}/${lang}#organization`;

  const offers = t.services.items.flatMap((item) => {
    const offer = buildOffer(item.slug, `${SITE_URL}/${lang}/servicios/${item.slug}`);
    if (!offer) return [];
    return [
      {
        ...offer,
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
          provider: { "@id": orgId },
        },
      },
    ];
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": orgId,
        name: "Camilo Pinzón",
        url: `${SITE_URL}/${lang}`,
        logo: `${SITE_URL}/profile.webp`,
        image: `${SITE_URL}/social/og-image.png`,
        description: t.seo.description,
        priceRange: es ? "290.000 a 7.900.000 COP" : "COP 290,000 to 7,900,000",
        currenciesAccepted: "COP",
        knowsLanguage: ["es", "en"],
        knowsAbout: es
          ? ["Diseño de sitios web", "SEO técnico", "GEO (optimización para motores generativos)", "Tiendas en línea con WooCommerce", "Next.js", "API de WhatsApp Business"]
          : ["Website design", "Technical SEO", "GEO (generative engine optimization)", "WooCommerce online stores", "Next.js", "WhatsApp Business API"],
        sameAs: [
          "https://github.com/CamiloPinzon",
          "https://www.linkedin.com/in/camilo-pinzon/",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bogotá",
          addressCountry: "CO",
        },
        areaServed: [
          { "@type": "City", name: "Bogotá" },
          { "@type": "Country", name: "Colombia" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: es ? "Paquetes de presencia, visibilidad y venta en línea" : "Presence, visibility and online sales packages",
          itemListElement: offers,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/${lang}#website`,
        url: `${SITE_URL}/${lang}`,
        name: "Camilo Pinzón",
        inLanguage: es ? "es-CO" : "en",
        publisher: { "@id": orgId },
      },
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/${lang}#contacto`,
        url: `${SITE_URL}/${lang}#contacto`,
        name: es ? "Contacto - Camilo Pinzón" : "Contact - Camilo Pinzón",
        mainEntity: { "@id": orgId },
      },
    ],
  };
}
