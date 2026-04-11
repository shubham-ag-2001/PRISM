import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext({
  theme:       'dark',
  isDark:      true,
  toggleTheme: () => {},
});

/**
 * ThemeProvider
 * - Default: 'dark' (existing dark design is unchanged)
 * - Persists to localStorage under 'prism_theme'
 * - Sets data-theme attribute on <html> element
 */
export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    const saved = localStorage.getItem('prism_theme');
    return saved === 'light' ? 'light' : 'dark'; // dark is the default
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('prism_theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === 'dark', toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
