"use client";

import type { AnchorHTMLAttributes } from "react";
import { trackEvent, type WhatsAppLocation } from "@/lib/analytics";

interface WhatsAppLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel"> {
  href: string;
  location: WhatsAppLocation;
  lang: string;
  /** Slug del paquete, cuando el botón es de un paquete concreto. */
  packageSlug?: string;
}

/** Enlace a WhatsApp que registra el clic como evento de conversión. */
export default function WhatsAppLink({
  location,
  lang,
  packageSlug,
  onClick,
  ...rest
}: WhatsAppLinkProps) {
  return (
    <a
      {...rest}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        trackEvent("whatsapp_click", { location, package: packageSlug, lang });
        onClick?.(e);
      }}
    />
  );
}
