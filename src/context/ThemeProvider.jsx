import { useLayoutEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";

const themeKey = "blindspot-theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function readTheme() {
  const saved = localStorage.getItem(themeKey);
  return saved === "light" || saved === "dark" ? saved : "system";
}

function applyTheme(theme) {
  const dark = theme === "dark" || (theme === "system" && systemDark.matches);
  document.documentElement.classList.toggle("dark", dark);
}

export function ThemeProvider({ children }) {
  const [theme, setPreference] = useState(readTheme);

  function setTheme(next) {
    // Persist the user's choice before a navigation can freeze this document.
    localStorage.setItem(themeKey, next);
    setPreference(next);
  }

  useLayoutEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useLayoutEffect(() => {
    // A cached document resumes with its previous React state and root class.
    function syncTheme() {
      const latest = readTheme();
      applyTheme(latest);
      setPreference(latest);
    }

    function handleStorage(event) {
      if (event.key === themeKey || event.key === null) syncTheme();
    }

    window.addEventListener("pageshow", syncTheme);
    window.addEventListener("storage", handleStorage);
    systemDark.addEventListener("change", syncTheme);

    return () => {
      window.removeEventListener("pageshow", syncTheme);
      window.removeEventListener("storage", handleStorage);
      systemDark.removeEventListener("change", syncTheme);
    };
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
