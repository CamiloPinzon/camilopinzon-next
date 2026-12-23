import { getTranslations } from "@/lib/i18n/translations";

const SITE = "https://camilopinzon.dev";

/** Precio en pesos (sin IVA) de cada paquete; el texto visible sale de `t.services.items`. */
const PACKAGE_PRICES: Record<string, { price: number; monthly?: boolean }> = {
  arranque: { price: 2400000 },
  tienda: { price: 7900000 },
  "automatizacion-whatsapp": { price: 1800000 },
  "plan-cuidado": { price: 290000, monthly: true },
};

export function buildHomeJsonLd(lang: string) {
  const t = getTranslations(lang);
  const es = lang === "es";
  const orgId = `${SITE}/${lang}#organization`;

  const offers = t.services.items.flatMap((item) => {
    const spec = PACKAGE_PRICES[item.slug];
    if (!spec) return [];
    return [
      {
        "@type": "Offer",
        url: `${SITE}/${lang}/servicios/${item.slug}`,
        priceCurrency: "COP",
        ...(spec.monthly
          ? {
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: spec.price,
                priceCurrency: "COP",
                unitCode: "MON",
                valueAddedTaxIncluded: false,
              },
            }
          : { price: spec.price, valueAddedTaxIncluded: false }),
        availability: "https://schema.org/InStock",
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
        url: `${SITE}/${lang}`,
        logo: `${SITE}/profile.webp`,
        image: `${SITE}/social/og-image.png`,
        description: t.seo.description,
        priceRange: es ? "290.000 a 7.900.000 COP" : "COP 290,000 to 7,900,000",
        currenciesAccepted: "COP",
        knowsLanguage: ["es", "en"],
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
          name: es ? "Paquetes para pymes" : "Packages for small businesses",
          itemListElement: offers,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/${lang}#website`,
        url: `${SITE}/${lang}`,
        name: "Camilo Pinzón",
        inLanguage: es ? "es-CO" : "en",
        publisher: { "@id": orgId },
      },
      {
        "@type": "ContactPage",
        "@id": `${SITE}/${lang}#contacto`,
        url: `${SITE}/${lang}#contacto`,
        name: es ? "Contacto - Camilo Pinzón" : "Contact - Camilo Pinzón",
        mainEntity: { "@id": orgId },
      },
    ],
  };
}
