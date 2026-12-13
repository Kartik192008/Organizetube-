import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme, type Theme } from '@/hooks/useTheme';
import { useFeatureUnlocks } from '@/hooks/useFeatureUnlocks';

export default function ThemeToggle() {
  const { theme, setTheme, THEME_CONFIGS } = useTheme();
  const { isFeatureUnlocked } = useFeatureUnlocks();
  const [open, setOpen] = useState(false);

  const hasDarkMode = isFeatureUnlocked('dark-mode') || isFeatureUnlocked('dark-mode');
  const hasAllThemes = isFeatureUnlocked('all-themes');

  const unlockedThemes: Theme[] = ['light'];
  if (hasDarkMode) unlockedThemes.push('dark');
  if (hasAllThemes) {
    unlockedThemes.push('sunset', 'ocean', 'forest', 'midnight');
  }

  const handleSelect = (t: Theme) => {
    setTheme(t);
    setOpen(false);
  };

  const handleToggle = () => {
    if (!hasDarkMode) {
      // Not unlocked, just toggle between light and dark free defaults will be disabled by gate
      return;
    }
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  if (!hasAllThemes) {
    // Simple toggle mode
    return (
      <button
        type="button"
        onClick={handleToggle}
        disabled={!hasDarkMode}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={!hasDarkMode ? 'Unlock Dark Mode for ₹30' : theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        className="flex h-10 w-10 shrink-0 items-center justify-center border border-primary-200 text-primary-700 transition-colors hover:border-primary-900 hover:bg-primary-100 hover:text-primary-900 disabled:opacity-40"
      >
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    );
  }

  // All themes unlocked - show dropdown picker
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Choose theme"
        title="Choose theme"
        className="flex h-10 items-center gap-2 border border-primary-200 px-3 text-primary-700 transition-colors hover:border-primary-900 hover:bg-primary-100 hover:text-primary-900"
      >
        <span
          className="h-4 w-4 rounded-full border border-primary-300"
          style={{ backgroundColor: THEME_CONFIGS[theme].previewColor }}
        />
        <span className="hidden text-sm font-semibold sm:inline">{THEME_CONFIGS[theme].label}</span>
        <Moon className="h-4 w-4 sm:hidden" />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-48 border-2 border-primary-900 bg-surface p-2 shadow-[4px_4px_0_0_#0A0A0A]">
          {(Object.keys(THEME_CONFIGS) as Theme[]).map((t) => {
            const isUnlocked = unlockedThemes.includes(t);
            return (
              <button
                key={t}
                type="button"
                disabled={!isUnlocked}
                onClick={() => handleSelect(t)}
                className={`flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition-colors ${
                  isUnlocked ? 'hover:bg-primary-50 text-primary-900' : 'opacity-40 cursor-not-allowed text-primary-500'
                } ${theme === t ? 'bg-accent-50 font-semibold' : ''}`}
              >
                <span
                  className="h-5 w-5 shrink-0 rounded-full border border-primary-300"
                  style={{ backgroundColor: THEME_CONFIGS[t].previewColor }}
                />
                <span className="flex-1">{THEME_CONFIGS[t].label}</span>
                {!isUnlocked && <span className="text-xs">🔒</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
