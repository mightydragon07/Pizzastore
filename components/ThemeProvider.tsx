"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "day" | "night";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const THEME_KEY = "orca-pizza-theme";

/**
 * Runs in <head> before first paint so night-mode visitors never see a flash
 * of the day palette. Mirrors the logic in ThemeProvider.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='day'&&t!=='night'){var h=new Date().getHours();t=(h<6||h>=18)?'night':'day'}if(t==='night')document.documentElement.classList.add('dark')}catch(e){}})();`;

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("day");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "night" : "day");
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", theme === "night");
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage blocked — theme still applies for this visit */
    }
  }, [theme, mounted]);

  const toggleTheme = () => setTheme((prev) => (prev === "day" ? "night" : "day"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
