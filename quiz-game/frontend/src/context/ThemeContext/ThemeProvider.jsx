import { useEffect, useState } from "react";
import ThemeContext from "./ThemeContext";

const PALETTES = ['AZURE', 'EMERALD', 'ROYAL', 'ACID', 'CRIMSON'];

export function ThemeProvider({ children }) {
  
const [palette, setPalette] = useState(() => {
  const saved = localStorage.getItem("palette");
  const normalised = saved?.toUpperCase();
  return PALETTES.includes(normalised) ? normalised : "AZURE";
});
const [theme, setTheme] = useState( () => localStorage.getItem("theme") || "dark" );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

   useEffect(() => {
    document.documentElement.setAttribute("data-palette", palette.toLowerCase());
    localStorage.setItem("palette", palette);
  }, [palette]);

  function toggleTheme() {
    setTheme( (prev) => (prev === "dark" ? "light" : "dark") );
  }

  function switchPalette(val) {
    const normalised = val.toUpperCase();
    if (PALETTES.includes(normalised)) setPalette(normalised);
  };

  return (
    <ThemeContext.Provider value={{ theme, switchPalette, palette, toggleTheme, palettes: PALETTES}}>
      {children}
    </ThemeContext.Provider>
  );
}