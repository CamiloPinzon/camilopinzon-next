// Shared application constants

/**
 * Public site origin, with www because that is the host Vercel serves: the apex redirects here.
 * Fixed on purpose so sitemap, canonicals, metadataBase and newsletter links always match;
 * an env fallback used to produce camilopinzon.com URLs.
 */
export const SITE_URL = "https://www.camilopinzon.dev";

export interface Brand {
  name: string;
  url: string;
  logo: string;
}

export const BRANDS: Brand[] = [
  {
    name: "AZAHAR",
    url: "https://azaharcoffee.com/",
    logo: "/Logo-Azahar-Cafe-01-1.svg",
  },
  {
    name: "EPIC MEDIA",
    url: "https://epicmedia.com.co/",
    logo: "/brands/epic-media.png",
  },
  {
    name: "P&L Constructor",
    url: "https://pylconstructor183.com/",
    logo: "/brands/pyl-constructor.webp",
  },
  {
    name: "DELASIERRA",
    url: "https://delasierra.vercel.app/",
    logo: "/brands/delasierra.webp",
  },
];
