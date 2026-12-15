import { useEffect, useState } from 'react';

export type Theme =
  | 'light'
  | 'dark'
  | 'sunset'
  | 'ocean'
  | 'forest'
  | 'midnight'
  | 'indigo'
  | 'rose';

const STORAGE_KEY = 'organizer-theme';

const THEME_CONFIGS: Record<Theme, { label: string; previewColor: string }> = {
  light: { label: 'Light', previewColor: '#ffffff' },
  dark: { label: 'Dark', previewColor: '#0f172a' },
  sunset: { label: 'Sunset', previewColor: '#ff9a8b' },
  ocean: { label: 'Ocean', previewColor: '#2193b0' },
  forest: { label: 'Forest', previewColor: '#43c6ac' },
  midnight: { label: 'Midnight', previewColor: '#1e3c72' },
  indigo: { label: 'Indigo', previewColor: '#6366f1' },
  rose: { label: 'Rose', previewColor: '#ec4899' },
};

function readInitialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && saved in THEME_CONFIGS) return saved as Theme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    // Reset all theme classes first
    Object.keys(THEME_CONFIGS).forEach((t) => root.classList.remove(`theme-${t}`));
    root.classList.add(`theme-${theme}`);
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return { theme, setTheme, toggleTheme, THEME_CONFIGS };
}
