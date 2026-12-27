import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import RecaptchaProvider from "@/components/providers/recaptcha-provider";
import GlobalBg from "@/components/global-bg/global-bg";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeScript } from "@/components/theme/theme-script";
import { ThemeProvider } from "@/components/theme/theme-provider";

import "./globals.css";

// Fuente principal para cuerpo y UI — moderna, legible, parecida a PP Neue Montreal
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

// Fuente para títulos y headings — geométrica, personalidad fuerte
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Camilo Pinzón | Sitios web con SEO y GEO, y tiendas en línea",
    template: "%s — Camilo Pinzon",
  },
  description:
    "Sitios web que Google y los asistentes de IA pueden encontrar, auditorías de SEO y GEO y tiendas en línea para pymes en Bogotá y Colombia.",
  metadataBase: new URL("https://camilopinzon.dev"),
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

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          {/* Background atmosférico global — position:fixed, z-index:-1, sin clipping */}
          <GlobalBg />
          <RecaptchaProvider />
          {children}
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
