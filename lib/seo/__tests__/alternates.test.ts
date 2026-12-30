import { describe, expect, it } from "vitest";
import { buildAlternates } from "../alternates";

describe("buildAlternates", () => {
  it("usa www, se enlaza a sí misma y manda x-default al español", () => {
    expect(buildAlternates("en", "blog")).toEqual({
      canonical: "https://www.camilopinzon.dev/en/blog",
      languages: {
        en: "https://www.camilopinzon.dev/en/blog",
        es: "https://www.camilopinzon.dev/es/blog",
        "x-default": "https://www.camilopinzon.dev/es/blog",
      },
    });
  });

  it("no deja barra final en el inicio", () => {
    expect(buildAlternates("es").canonical).toBe("https://www.camilopinzon.dev/es");
  });
});
