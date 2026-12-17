import { createContext, useContext, useEffect, useState } from 'react';

// ThemeContext holds the global light/dark theme.
//
// The theme is applied by setting a data-theme attribute on the <html>
// element. The CSS in index.css swaps the colour variables for
// [data-theme='dark'], so every existing page, card, form and button changes
// together without any component needing to know about the theme.

const STORAGE_KEY = 'agriconnect-theme';
const THEMES = ['light', 'dark'];

// Read the saved choice (if any). The small script in index.html uses the same
// key to set data-theme BEFORE React loads, which prevents a flash of the
// wrong theme on refresh.
function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (THEMES.includes(saved)) return saved;
  } catch {
    // localStorage can be blocked (e.g. private mode) — fall back to light.
  }
  return 'light';
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Whenever the theme changes: update <html data-theme="..."> and remember it.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors — the theme still works for this visit.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === 'dark', toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook — useTheme() gives any component the current theme and toggle.
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>');
  return context;
}
