import React from "react";
import {
  DAY_START,
  NIGHT_START,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from "@/lib/theme/calculate-progress";

/**
 * Aplica el tema antes del primer pintado para evitar el destello.
 * Las horas salen de `calculate-progress.ts`, igual que en `ThemeProvider`.
 */
export const ThemeScript = ({ forcedMode }: { forcedMode?: ThemeMode }) => {
  const code = `
    (function() {
      var mode = ${JSON.stringify(forcedMode ?? null)};
      try {
        mode = mode || localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
      } catch (e) {}
      var now = new Date();
      var h = now.getHours() + now.getMinutes() / 60;
      var dark = mode === 'dark' || (mode !== 'light' && (h < ${DAY_START} || h >= ${NIGHT_START}));
      var style = document.documentElement.style;
      style.setProperty('--theme-progress', dark ? '1' : '0');
      style.colorScheme = dark ? 'dark' : 'light';
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
};
