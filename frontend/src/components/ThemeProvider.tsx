"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: Theme;
  themes: Theme[];
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  setTheme: () => {},
  resolvedTheme: "dark",
  themes: ["dark", "light"],
});

export function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "dark",
}: {
  children: React.ReactNode;
  attribute?: string;
  defaultTheme?: string;
  enableSystem?: boolean;
}) {
  const initial: Theme = defaultTheme === "light" ? "light" : "dark";
  const [theme, setThemeState] = useState<Theme>(initial);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("sarjom-theme");
      if (saved === "light" || saved === "dark") {
        setThemeState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (attribute === "class") {
      root.classList.toggle("dark", theme === "dark");
      root.classList.toggle("light", theme === "light");
    }
    root.style.colorScheme = theme;
    if (theme === "dark") {
      root.style.removeProperty("--bg");
      root.style.removeProperty("--surface");
      document.body.style.removeProperty("background-color");
    }
    try {
      window.localStorage.setItem("sarjom-theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme, attribute]);


  useEffect(() => {
    let active = true;
    fetch("/api/site-design", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !data.design || !data.design.theme) return;
        const root = document.documentElement;
        const t = data.design.theme;
        const primary = t.primary || t.primaryColor;
        const primaryDark = t.primaryDark || primary;
        const accent = t.accent || primary;
        const bg = t.bg || t.backgroundColor;
        const surface = t.surface || t.surfaceColor;
        const radius = t.cardRadius || t.radius;

        if (typeof primary === "string" && primary) {
          root.style.setProperty("--brand-primary", primary);
          root.style.setProperty("--brand-accent", accent || primary);
        }
        if (typeof primaryDark === "string" && primaryDark) {
          root.style.setProperty("--brand-primary-dark", primaryDark);
        }
        if (typeof bg === "string" && bg) {
          root.style.setProperty("--site-bg", bg);
        }
        if (typeof surface === "string" && surface) {
          root.style.setProperty("--site-surface", surface);
        }
        if (typeof radius === "string" && radius) {
          root.style.setProperty("--site-radius", radius);
        }
        if (typeof t.fontFamily === "string" && t.fontFamily) {
          root.style.setProperty("--site-font", t.fontFamily);
        }
        if (t.cardElevation) {
          root.dataset.cardElevation = String(t.cardElevation);
        }
        if (t.sectionSpacing) {
          root.dataset.sectionSpacing = String(t.sectionSpacing);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const setTheme = (next: Theme) => setThemeState(next);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        resolvedTheme: theme,
        themes: ["dark", "light"],
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}