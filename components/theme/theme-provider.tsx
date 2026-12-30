"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import {
  isThemeMode,
  resolveThemeProgress,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from "@/lib/theme/calculate-progress";

interface ThemeContextType {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function readSavedMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeMode(saved) ? saved : "dynamic";
  } catch {
    return "dynamic"; // Almacenamiento bloqueado por el navegador
  }
}

function applyTheme(mode: ThemeMode) {
  const progress = resolveThemeProgress(mode, new Date());
  const { style } = document.documentElement;
  style.setProperty("--theme-progress", String(progress));
  // Los controles nativos (listas, autocompletar, scroll) siguen el mismo tema
  style.colorScheme = progress === 1 ? "dark" : "light";
}

export const ThemeProvider = ({
  children,
  forcedMode,
}: {
  children: ReactNode;
  forcedMode?: ThemeMode;
}) => {
  // null hasta leer la preferencia: mientras tanto manda lo que puso ThemeScript
  const [savedMode, setSavedMode] = useState<ThemeMode | null>(null);
  const activeMode = forcedMode ?? savedMode;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSavedMode(readSavedMode());
  }, []);

  useEffect(() => {
    if (!activeMode) return;
    applyTheme(activeMode);

    if (activeMode !== "dynamic") return;
    const update = () => applyTheme("dynamic");
    const interval = setInterval(update, 60000);
    // Al volver a una pestaña dormida, no esperar al siguiente minuto
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, [activeMode]);

  const setThemeMode = (mode: ThemeMode) => {
    setSavedMode(mode);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Sin almacenamiento, la elección dura lo que dure la visita
    }
  };

  return (
    <ThemeContext.Provider value={{ themeMode: activeMode ?? "dynamic", setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
