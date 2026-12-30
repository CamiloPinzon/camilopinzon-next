import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

/** Metadata común a los dos layouts raíz; cada página pone encima la suya. */
export const baseMetadata: Metadata = {
  title: {
    default: "Camilo Pinzón | Sitios web con SEO y GEO, y tiendas en línea",
    template: "%s — Camilo Pinzon",
  },
  description:
    "Sitios web que Google y los asistentes de IA pueden encontrar, auditorías de SEO y GEO y tiendas en línea para pymes en Bogotá y Colombia.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    title: "Camilo Pinzón | Sitios web con SEO y GEO, y tiendas en línea",
    description: "Sitios web que Google y los asistentes de IA pueden encontrar, auditorías de SEO y GEO y tiendas en línea para pymes en Bogotá y Colombia.",
    siteName: "Camilo Pinzón",
    locale: "es_CO",
    alternateLocale: "en_US",
    images: [
      {
        url: "/social/og-image.png",
        width: 1200,
        height: 630,
        alt: "Camilo Pinzón | Sitios web con SEO y GEO, y tiendas en línea",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Camilo Pinzón | Sitios web con SEO y GEO, y tiendas en línea",
    description: "Sitios web que Google y los asistentes de IA pueden encontrar, auditorías de SEO y GEO y tiendas en línea para pymes en Bogotá y Colombia.",
    images: ["/social/twitter-card.png"],
    creator: "@CamiloPinzonDev",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/social/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/social/site.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    other: {
      "facebook-domain-verification": "ght3sfge61gajaah4lxntr3zd0s05f",
    },
  },
};
