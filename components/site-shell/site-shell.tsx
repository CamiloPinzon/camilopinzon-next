import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import RecaptchaProvider from "@/components/providers/recaptcha-provider";
import GlobalBg from "@/components/global-bg/global-bg";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeScript } from "@/components/theme/theme-script";
import { ThemeProvider } from "@/components/theme/theme-provider";
import type { ThemeMode } from "@/lib/theme/calculate-progress";

import "@/app/globals.css";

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

/**
 * Documento HTML común a los dos layouts raíz (`app/[lang]` y `app/admin`).
 * Son dos para que `<html lang>` salga del servidor con el idioma de la ruta.
 */
export default function SiteShell({
  htmlLang,
  forcedTheme,
  children,
}: Readonly<{ htmlLang: string; forcedTheme?: ThemeMode; children: ReactNode }>) {
  return (
    <html
      lang={htmlLang}
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- es App Router: next/head no aplica aquí */}
      <head>
        <ThemeScript forcedMode={forcedTheme} />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider forcedMode={forcedTheme}>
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
