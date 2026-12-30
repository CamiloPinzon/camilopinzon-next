import type { PackageSlug } from "@/lib/packages/package-content";

/**
 * Precio en pesos (sin IVA) de cada paquete, para los datos estructurados.
 * El texto visible sale de `t.services.items`: si cambia un precio, cambia los dos.
 */
export interface PackagePrice {
  price: number;
  /** Cobro mensual (planes) */
  monthly?: boolean;
  /** El precio es un mínimo ("desde"), no un valor fijo */
  from?: boolean;
}

export const PACKAGE_PRICES: Record<PackageSlug, PackagePrice> = {
  arranque: { price: 2400000 },
  "sitio-corporativo": { price: 4900000 },
  "auditoria-seo-geo": { price: 1200000 },
  "ajustes-seo-geo": { price: 480000, from: true },
  tienda: { price: 7900000 },
  "automatizacion-whatsapp": { price: 1800000 },
  "plan-cuidado": { price: 290000, monthly: true },
  "plan-visibilidad": { price: 590000, monthly: true },
};

/** Oferta de schema.org para un paquete, con el precio según su tipo. */
export function buildOffer(slug: string, url: string) {
  const spec = PACKAGE_PRICES[slug as PackageSlug];
  if (!spec) return null;

  const priceFields = spec.monthly
    ? {
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: spec.price,
          priceCurrency: "COP",
          unitCode: "MON",
          valueAddedTaxIncluded: false,
        },
      }
    : spec.from
      ? {
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: spec.price,
            priceCurrency: "COP",
            valueAddedTaxIncluded: false,
          },
        }
      : { price: spec.price, valueAddedTaxIncluded: false };

  return {
    "@type": "Offer",
    url,
    priceCurrency: "COP",
    ...priceFields,
    availability: "https://schema.org/InStock",
  };
}
