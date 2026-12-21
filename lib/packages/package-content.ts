/**
 * Contenido largo de las páginas de paquete (/[lang]/servicios/[paquete]).
 * Nombre, precio, plazo y mensaje de WhatsApp salen de `t.services.items`.
 * Una página existe solo cuando su paquete tiene contenido aquí, en los dos idiomas.
 */
export type PackageSlug =
  | "arranque"
  | "tienda"
  | "automatizacion-whatsapp"
  | "plan-cuidado";

export type PackageLang = "en" | "es";

export interface PackageContent {
  metaTitle: string;
  metaDescription: string;
  /** Párrafos sobre el problema que resuelve el paquete */
  problem: string[];
  includes: string[];
  excludes: string[];
  /** Condiciones de pago, junto al precio */
  payment: string;
  /** Solo para los paquetes que tienen garantía */
  guarantee?: string;
  faq: { question: string; answer: string }[];
}

export const PACKAGE_CONTENT: Partial<
  Record<PackageSlug, Record<PackageLang, PackageContent>>
> = {};

export function getPackageSlugs(): PackageSlug[] {
  return Object.keys(PACKAGE_CONTENT) as PackageSlug[];
}

export function getPackageContent(
  slug: string,
  lang: string,
): PackageContent | null {
  if (!Object.hasOwn(PACKAGE_CONTENT, slug)) return null;
  return PACKAGE_CONTENT[slug as PackageSlug]?.[lang === "es" ? "es" : "en"] ?? null;
}
