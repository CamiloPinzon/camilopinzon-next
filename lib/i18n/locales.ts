export const LOCALES = ["en", "es"] as const;

export type Locale = (typeof LOCALES)[number];

/** El público principal está en Colombia: sin otra señal, el sitio abre en español. */
export const DEFAULT_LOCALE: Locale = "es";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Elige el idioma según la cabecera Accept-Language. Gana el idioma del sitio con
 * mayor preferencia; si no viene ninguno (por ejemplo, en Googlebot), queda el español.
 */
export function pickLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;

  let best: { locale: Locale; quality: number } | null = null;
  for (const entry of acceptLanguage.split(",")) {
    const [tag = "", ...params] = entry.trim().split(";");
    const base = tag.trim().toLowerCase().split("-")[0] ?? "";
    if (!isLocale(base)) continue;

    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    const quality = q ? Number.parseFloat(q.slice(2)) : 1;
    if (!(quality > 0)) continue;
    if (!best || quality > best.quality) best = { locale: base, quality };
  }

  return best?.locale ?? DEFAULT_LOCALE;
}
