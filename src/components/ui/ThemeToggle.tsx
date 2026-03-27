import { useEffect, useState } from 'react';
import { Moon, Sun } from '@phosphor-icons/react';

const THEME_KEY = 'theme';

type Theme = 'light' | 'dark';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem(THEME_KEY) as Theme | null : null;
    const prefersDark =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)')?.matches;
    const initial = (stored as Theme | null) ?? (prefersDark ? 'dark' : 'light');

    setTheme(initial);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  return (
    <button
      type="button"
      aria-label="Cambiar tema"
      onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      className="inline-flex items-center justify-center rounded-full border border-border bg-background p-2 text-foreground shadow-sm transition hover:bg-accent/10 focus:outline-none focus:ring-2 focus:ring-ring"
    >
      {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
