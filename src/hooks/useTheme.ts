import { useState, useEffect } from 'react';

type Theme = 'xbox' | 'playstation' | 'switch' | 'custom';

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>('xbox');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  return { theme, changeTheme };
};
