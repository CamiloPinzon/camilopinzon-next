import type { ReactNode } from "react";
import SiteShell from "@/components/site-shell/site-shell";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n/locales";
import { baseMetadata } from "@/lib/seo/base-metadata";

export const metadata = baseMetadata;

export default async function LangRootLayout({
  children,
  params,
}: Readonly<{ children: ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;

  return (
    <SiteShell htmlLang={isLocale(lang) ? lang : DEFAULT_LOCALE}>
      {children}
    </SiteShell>
  );
}
