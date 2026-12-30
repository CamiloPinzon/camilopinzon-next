import { track } from "@vercel/analytics";

/**
 * Eventos de conversión del sitio, para el panel de Vercel Analytics.
 * Las propiedades son siempre categorías (lugar, paquete, idioma), nunca datos
 * personales: ni nombre, ni correo, ni número, ni lo que escribe la persona.
 */
export type WhatsAppLocation =
  | "hero"
  | "how_we_work"
  | "package_card"
  | "package_page"
  | "floating"
  | "blog_cta"
  | "agency_page"
  | "referral_page";

export type PackageLocation =
  | "hero"
  | "card_cta"
  | "card_details"
  | "menu"
  | "blog_cta";

interface ConversionEvents {
  /** Clic en un botón que abre WhatsApp. */
  whatsapp_click: { location: WhatsAppLocation; package?: string; lang: string };
  /** Solicitud de diagnóstico enviada con éxito desde el formulario. */
  form_submit: { form: "diagnostic"; package: string; lang: string };
  /** Clic en un paquete: botón o enlace de la tarjeta, o enlace del menú. */
  package_click: { package: string; lang: string; location: PackageLocation };
}

export function trackEvent<N extends keyof ConversionEvents>(
  name: N,
  props: ConversionEvents[N],
) {
  // Vercel descarta las propiedades undefined; las quitamos para no enviarlas.
  const clean = Object.fromEntries(
    Object.entries(props).filter(([, v]) => v !== undefined),
  ) as Record<string, string>;
  track(name, clean);
}
