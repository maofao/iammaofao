import { useState, useEffect } from 'react';
import { Theme, STORAGE_KEY, DEFAULT_THEME } from '../config/theme';

function isValidTheme(value: string | null): value is Theme {
  return value === 'classic' || value === 'symbiote';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // SSR safety check
    if (typeof window === 'undefined') return;
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (isValidTheme(savedTheme)) {
      setTheme(savedTheme);
    } else {
      setTheme(DEFAULT_THEME);
    }
    setIsLoaded(true);
  }, []);

  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, newTheme);
    }
  };

  return { theme, isLoaded, changeTheme };
}