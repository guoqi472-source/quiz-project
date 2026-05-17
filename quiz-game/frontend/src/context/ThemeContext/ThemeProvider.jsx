import { useEffect, useState } from "react";
import ThemeContext from "./ThemeContext";

const PALETTES = ['ocean', 'forest', 'royal', 'neon', 'rose'];

export function ThemeProvider({ children }) {
  
const [palette, setPalette] = useState(() => {
  const saved = localStorage.getItem("palette");
  return saved && PALETTES.includes(saved) ? saved : "ocean";
});
const [theme, setTheme] = useState( () => localStorage.getItem("theme") || "dark" );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

   useEffect(() => {
    document.documentElement.setAttribute("data-palette", palette);
    localStorage.setItem("palette", palette);
  }, [palette]);

  function toggleTheme() {
    setTheme( (prev) => (prev === "dark" ? "light" : "dark") );
  }

  function switchPalette(val) {
    if (PALETTES.includes(val)) setPalette(val);
  };

  return (
    <ThemeContext.Provider value={{ theme, switchPalette, palette, toggleTheme, palettes: PALETTES}}>
      {children}
    </ThemeContext.Provider>
  );
}