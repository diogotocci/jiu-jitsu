'use client';

import { Moon, Sun, SunMoon } from 'lucide-react';
import { useState } from 'react';
import { nextTheme, THEME_COOKIE, THEME_LABELS, type Theme } from '@/domain/theme';

const ICONS = { auto: SunMoon, light: Sun, dark: Moon };

/** Light, dark or following the phone. Saved in a cookie so the server renders the right theme on the next visit. */
export function ThemeToggle({ initial }: { initial: Theme }) {
  const [theme, setTheme] = useState(initial);
  const Icon = ICONS[theme];

  function cycle() {
    const next = nextTheme(theme);
    setTheme(next);
    if (next === 'auto') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = next;
    document.cookie = `${THEME_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <button
      type="button"
      className="icon-button"
      onClick={cycle}
      aria-label={`Tema: ${THEME_LABELS[theme]}. Trocar`}
      title={`Tema: ${THEME_LABELS[theme]}`}
    >
      <Icon size={20} aria-hidden />
    </button>
  );
}
