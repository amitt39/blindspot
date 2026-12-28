import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("blindspot-theme");

    return ["light", "dark", "system"].includes(saved) ? saved : "system";
  });

  useEffect(() => {
    localStorage.setItem("blindspot-theme", theme);
  }, [theme]);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const isDark =
      theme === "dark" || (theme === "system" && mediaQuery.matches);

    document.documentElement.classList.toggle("dark", isDark);

    function handleChange(e) {
      document.documentElement.classList.toggle("dark", e.matches);
    }

    if (theme === "system") {
      mediaQuery.addEventListener("change", handleChange);
    }

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
