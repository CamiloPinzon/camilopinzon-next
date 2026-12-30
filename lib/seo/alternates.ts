import { SITE_URL } from "../constants";
import { DEFAULT_LOCALE, LOCALES } from "../i18n/locales";

/** URL absoluta de una página en un idioma. `path` va sin barra inicial; vacío es el inicio. */
export function localizedUrl(lang: string, path = ""): string {
  return `${SITE_URL}/${lang}${path ? `/${path}` : ""}`;
}

/** Versiones de la página por idioma, con x-default para quien no usa ninguno de los dos. */
export function languageUrls(path = ""): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((l) => [l, localizedUrl(l, path)])),
    "x-default": localizedUrl(DEFAULT_LOCALE, path),
  };
}

/** Canonical y hreflang de una página pública. */
export function buildAlternates(lang: string, path = "") {
  return {
    canonical: localizedUrl(lang, path),
    languages: languageUrls(path),
  };
}
