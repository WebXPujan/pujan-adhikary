
import { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { matchPath, useLocation } from "react-router-dom";

type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isThemeLocked: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const isThemeLocked = matchPath("/about", pathname) !== null;
  const [preferredTheme, setPreferredTheme] = useState<Theme>(
    () => (localStorage.getItem("theme") as Theme) || "light"
  );
  const theme = isThemeLocked ? "dark" : preferredTheme;
  const setTheme = (nextTheme: Theme) => {
    if (!isThemeLocked) setPreferredTheme(nextTheme);
  };

  useLayoutEffect(() => {
    const root = window.document.documentElement;
    
    // Remove the previous theme class
    root.classList.remove("light", "dark");
    
    // Add the new theme class
    root.classList.add(theme);
    
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("theme", preferredTheme);
  }, [preferredTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isThemeLocked }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  
  return context;
}
