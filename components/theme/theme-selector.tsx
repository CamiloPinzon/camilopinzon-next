"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "./theme-provider";
import { Sun, Moon, Sparkles } from "lucide-react";
import styles from "./theme-selector.module.scss";

interface ThemeSelectorProps {
  labels: {
    themeLabel: string;
    themeLight: string;
    themeDynamic: string;
    themeDark: string;
  };
}

export default function ThemeSelector({ labels }: ThemeSelectorProps) {
  const { themeMode, setThemeMode } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    // Avoid hydration mismatch by rendering a hidden skeleton
    return (
      <div className={styles.pillSwitcher} style={{ visibility: "hidden" }}>
        <button className={styles.pillItem}><Sun /></button>
        <button className={styles.pillItem}><Sparkles /></button>
        <button className={styles.pillItem}><Moon /></button>
      </div>
    );
  }

  return (
    <div className={styles.pillSwitcher} role="group" aria-label={labels.themeLabel}>
      <button
        className={`${styles.pillItem} ${themeMode === "light" ? styles.active : ""}`}
        onClick={() => setThemeMode("light")}
        aria-label={labels.themeLight}
        aria-pressed={themeMode === "light"}
        title={labels.themeLight}
      >
        <Sun />
      </button>
      <button
        className={`${styles.pillItem} ${themeMode === "dynamic" ? styles.active : ""}`}
        onClick={() => setThemeMode("dynamic")}
        aria-label={labels.themeDynamic}
        aria-pressed={themeMode === "dynamic"}
        title={labels.themeDynamic}
      >
        <Sparkles />
      </button>
      <button
        className={`${styles.pillItem} ${themeMode === "dark" ? styles.active : ""}`}
        onClick={() => setThemeMode("dark")}
        aria-label={labels.themeDark}
        aria-pressed={themeMode === "dark"}
        title={labels.themeDark}
      >
        <Moon />
      </button>
    </div>
  );
}
