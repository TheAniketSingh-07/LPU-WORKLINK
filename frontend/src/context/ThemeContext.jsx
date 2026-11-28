import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('wl_theme', theme);
  }, [theme]);
  const toggle = useCallback(() => {
    const el = document.documentElement;
    el.classList.add('theme-anim'); // enables the smooth colour transition for 400ms
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    setTimeout(() => el.classList.remove('theme-anim'), 400);
  }, []);
  const value = useMemo(() => ({ theme, toggle }), [theme, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
