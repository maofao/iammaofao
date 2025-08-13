import { useState, useEffect } from 'react';
import { Theme, STORAGE_KEY, DEFAULT_THEME } from '../config/theme';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem(STORAGE_KEY) as Theme;
    if (savedTheme && (savedTheme === 'classic' || savedTheme === 'symbiote')) {
      setTheme(savedTheme);
    }
    setIsLoaded(true);
  }, []);

  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem(STORAGE_KEY, newTheme);
  };

  return { theme, isLoaded, changeTheme };
} 