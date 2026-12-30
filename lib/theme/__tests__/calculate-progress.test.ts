import { describe, it, expect } from "vitest";
import {
  calculateThemeProgress,
  DAY_START,
  NIGHT_START,
  resolveThemeProgress,
} from "../calculate-progress";

describe("calculateThemeProgress", () => {
  it("is light by day and dark by night", () => {
    expect(calculateThemeProgress(12)).toBe(0);
    expect(calculateThemeProgress(0)).toBe(1);
    expect(calculateThemeProgress(23)).toBe(1);
  });

  it("switches exactly at the configured times", () => {
    expect(calculateThemeProgress(DAY_START - 0.01)).toBe(1);
    expect(calculateThemeProgress(DAY_START)).toBe(0);
    expect(calculateThemeProgress(NIGHT_START - 0.01)).toBe(0);
    expect(calculateThemeProgress(NIGHT_START)).toBe(1);
  });

  it("handles hour values beyond 24 (wraps correctly)", () => {
    expect(calculateThemeProgress(25)).toBe(calculateThemeProgress(1));
    expect(calculateThemeProgress(-1)).toBe(calculateThemeProgress(23));
  });
});

describe("resolveThemeProgress", () => {
  const noon = new Date(2026, 0, 1, 12, 0);
  const midnight = new Date(2026, 0, 1, 0, 0);

  it("ignores the time when the visitor picked a theme", () => {
    expect(resolveThemeProgress("dark", noon)).toBe(1);
    expect(resolveThemeProgress("light", midnight)).toBe(0);
  });

  it("follows the time in dynamic mode", () => {
    expect(resolveThemeProgress("dynamic", noon)).toBe(0);
    expect(resolveThemeProgress("dynamic", midnight)).toBe(1);
  });
});
