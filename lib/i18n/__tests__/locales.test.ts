import { describe, expect, it } from "vitest";
import { isLocale, pickLocale } from "../locales";

describe("pickLocale", () => {
  it.each([
    [null, "es"],
    ["", "es"],
    ["es-CO,es;q=0.9,en;q=0.8", "es"],
    ["en-US,en;q=0.9", "en"],
    ["en-US,en;q=0.9,es;q=0.8", "en"],
    ["en;q=0.4, es-419;q=0.9", "es"],
    ["fr-FR,fr;q=0.9", "es"],
    ["fr-FR,fr;q=0.9,en;q=0.5", "en"],
    ["en;q=0", "es"],
    ["*", "es"],
  ])("%s → %s", (header, expected) => {
    expect(pickLocale(header)).toBe(expected);
  });
});

describe("isLocale", () => {
  it("rechaza lo que no es un idioma del sitio", () => {
    expect(isLocale("es")).toBe(true);
    expect(isLocale("llms.txt")).toBe(false);
    expect(isLocale("fr")).toBe(false);
  });
});
