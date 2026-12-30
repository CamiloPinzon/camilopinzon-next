import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it, expect } from "vitest";
import { calculateThemeProgress } from "../calculate-progress";

type Rgb = [number, number, number];

const WCAG_AA = 4.5;
const MINUTES_PER_DAY = 24 * 60;
const root = process.cwd();
const css = readFileSync(join(root, "app/globals.css"), "utf8");

/** Reads the real token, so the test cannot drift from globals.css. */
function token(name: string): Rgb {
  const hex = css.match(new RegExp(`--color-${name}:\\s*#([0-9a-f]{6})\\b`, "i"))?.[1];
  if (!hex) throw new Error(`Token --color-${name} not found as hex in globals.css`);
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
}

/** color-mix(in srgb, top amount, bottom) */
function mix(top: Rgb, bottom: Rgb, amount: number): Rgb {
  return bottom.map((c, i) => c + (top[i] - c) * amount) as Rgb;
}

const themed = (name: string, progress: number) =>
  mix(token(`${name}-dark`), token(`${name}-light`), progress);

function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Every surface the site puts text on, tints included. */
function surfaces(progress: number): Record<string, Rgb> {
  const page = themed("ghost-white", progress);
  const card = themed("canvas", progress);
  const ink = themed("midnight-ink", progress);
  const blue = token("future-blue");
  return {
    page,
    card,
    "gray pill": mix([117, 117, 117], page, 0.12),
    "form field": mix(ink, card, 0.05),
    "blue tint on card": mix(blue, card, 0.1),
    "blue tint on page": mix(blue, page, 0.1),
    "page under the blue glow": mix([0, 102, 255], page, 0.13),
  };
}

describe("WCAG AA contrast (≥4.5:1) at every minute of the day", () => {
  for (const text of ["midnight-ink", "slate-comment", "accent-text", "error"]) {
    it(`${text} is readable on every surface`, () => {
      const failures: string[] = [];
      for (let minute = 0; minute < MINUTES_PER_DAY; minute++) {
        const progress = calculateThemeProgress(minute / 60);
        const color = themed(text, progress);
        for (const [name, background] of Object.entries(surfaces(progress))) {
          const ratio = contrast(color, background);
          if (ratio < WCAG_AA) {
            const time = `${Math.floor(minute / 60)}:${String(minute % 60).padStart(2, "0")}`;
            failures.push(`${time} on ${name}: ${ratio.toFixed(2)}`);
          }
        }
      }
      expect(failures).toEqual([]);
    });
  }

  it("button text is readable on the brand blue", () => {
    expect(contrast(token("on-accent"), token("future-blue"))).toBeGreaterThanOrEqual(WCAG_AA);
  });
});

describe("component styles", () => {
  it("never use the brand blue as text color (use --color-accent-text)", () => {
    const offenders = readdirSync(join(root, "components"), { recursive: true, encoding: "utf8" })
      .filter((file) => /\.(scss|tsx)$/.test(file))
      .filter((file) =>
        /(?<![\w-])color:\s*"?var\(--color-future-blue/.test(
          readFileSync(join(root, "components", file), "utf8"),
        ),
      );
    expect(offenders).toEqual([]);
  });
});
