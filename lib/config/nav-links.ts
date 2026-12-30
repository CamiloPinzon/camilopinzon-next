/**
 * Shared navigation link definitions.
 * Single source of truth for both MainNav and Footer.
 * To add, remove or reorder menu items, edit ONLY this file.
 */
export interface NavLink {
  /** Key inside the `t.nav` translations object */
  labelKey: "home" | "services" | "portfolio" | "news" | "blog";
  /** Anchor hash (without #) */
  hash: string;
}

export const NAV_LINKS: NavLink[] = [
  { labelKey: "home", hash: "inicio" },
  { labelKey: "services", hash: "servicios" },
  // { labelKey: "portfolio", hash: "portafolio" }, // Casos de éxito: oculto temporalmente, ver CLAUDE.md
  { labelKey: "news", hash: "novedades" },
  { labelKey: "blog", hash: "blogs" },
];

/** Ruta de la página de un paquete: /es/servicios/arranque */
export function packageHref(lang: string, slug: string): string {
  return `/${lang}/servicios/${slug}`;
}

/** Página para agencias en marca blanca: /es/agencias (enlazada solo desde el pie) */
export const AGENCIES_PATH = "agencias";

/** Página del programa de referidos: /es/referidos (enlazada solo desde el pie) */
export const REFERRALS_PATH = "referidos";

/** Contact CTA — rendered separately as a button in nav and footer */
export const CONTACT_HASH = "contacto";
