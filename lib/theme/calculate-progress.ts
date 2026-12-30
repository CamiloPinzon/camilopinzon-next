/**
 * Time-based theme: light by day, dark by night.
 *
 * The value is always 0 (light) or 1 (dark), never in between. Text and
 * background swap places between themes, so any gradual blend makes them cross:
 * halfway through, both are the same gray and the contrast drops to 1:1.
 */
export type ThemeMode = "light" | "dark" | "dynamic";
export type ThemeProgress = 0 | 1;

export const THEME_STORAGE_KEY = "theme-mode";

export const DAY_START = 6.75; // 06:45, switches to light
export const NIGHT_START = 19.75; // 19:45, switches to dark

/**
 * @param hours - decimal hours (e.g. 6.5 = 6:30 AM). Wraps around 24h.
 */
export function calculateThemeProgress(hours: number): ThemeProgress {
  const h = ((hours % 24) + 24) % 24;
  return h >= DAY_START && h < NIGHT_START ? 0 : 1;
}

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark" || value === "dynamic";
}

export function resolveThemeProgress(mode: ThemeMode, now: Date): ThemeProgress {
  if (mode === "dark") return 1;
  if (mode === "light") return 0;
  return calculateThemeProgress(now.getHours() + now.getMinutes() / 60);
}
