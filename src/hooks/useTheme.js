import { useCallback, useEffect, useState } from "react";

const KEY = "portfolio-theme";

// Le script de index.html a déjà posé data-theme sur <html> avant le rendu.
export default function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "dark",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* stockage indisponible (navigation privée) : on ignore */
    }
  }, [theme]);

  const toggle = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    [],
  );
  return { theme, toggle };
}
