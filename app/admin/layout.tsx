import type { ReactNode } from "react";
import SiteShell from "@/components/site-shell/site-shell";
import { baseMetadata } from "@/lib/seo/base-metadata";

export const metadata = baseMetadata;

export default function AdminRootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <SiteShell htmlLang="en">{children}</SiteShell>;
}
