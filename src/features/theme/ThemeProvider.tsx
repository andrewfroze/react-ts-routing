import { useState, type ReactNode } from 'react';
import useLocalStorage from '@/features/hooks/useLocalStorage';
import { isTheme, ThemeContext, type Theme } from './ThemeContext';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [initialTheme] = useState<Theme>(() => {
    try {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (error) {
      console.error('Failed to read the browser color scheme:', error);
      return 'light';
    }
  });
  const [theme, setTheme] = useLocalStorage<Theme>('theme', initialTheme, isTheme);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div data-theme={theme}>{children}</div>
    </ThemeContext.Provider>
  );
}
