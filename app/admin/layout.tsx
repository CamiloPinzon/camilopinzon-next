import type { ReactNode } from "react";
import SiteShell from "@/components/site-shell/site-shell";
import { baseMetadata } from "@/lib/seo/base-metadata";

export const metadata = baseMetadata;

export default function AdminRootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  // El panel usa tarjetas blancas fijas: en tema oscuro su texto no se leería
  return (
    <SiteShell htmlLang="en" forcedTheme="light">
      {children}
    </SiteShell>
  );
}
