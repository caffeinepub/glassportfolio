import type React from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Palette = "theme-midnight" | "theme-purple" | "theme-emerald";
export type Mode = "dark" | "light";

interface ThemeContextValue {
  palette: Palette;
  mode: Mode;
  setPalette: (p: Palette) => void;
  toggleMode: () => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  palette: "theme-midnight",
  mode: "dark",
  setPalette: () => {},
  toggleMode: () => {},
  isDark: true,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [palette, setPaletteState] = useState<Palette>(() => {
    return (
      (localStorage.getItem("portfolio-palette") as Palette) || "theme-midnight"
    );
  });
  const [mode, setMode] = useState<Mode>(() => {
    return (localStorage.getItem("portfolio-mode") as Mode) || "dark";
  });

  useEffect(() => {
    const html = document.documentElement;
    // Remove all theme classes
    html.classList.remove("theme-midnight", "theme-purple", "theme-emerald");
    html.classList.remove("light-mode", "dark-mode", "dark");
    // Add current theme
    html.classList.add(palette);
    if (mode === "light") {
      html.classList.add("light-mode");
    } else {
      html.classList.add("dark");
    }
    localStorage.setItem("portfolio-palette", palette);
    localStorage.setItem("portfolio-mode", mode);
  }, [palette, mode]);

  const setPalette = useCallback((p: Palette) => {
    setPaletteState(p);
  }, []);

  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return (
    <ThemeContext.Provider
      value={{ palette, mode, setPalette, toggleMode, isDark: mode === "dark" }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
