export const THEMES = ['auto', 'light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_COOKIE = 'theme';
export const THEME_LABELS: Record<Theme, string> = { auto: 'Automático', light: 'Claro', dark: 'Escuro' };

/** Anything unknown (no cookie, old value) falls back to following the phone. */
export function parseTheme(value: string | undefined): Theme {
  return THEMES.find((theme) => theme === value) ?? 'auto';
}

/** The topbar button cycles automatic, light, dark. */
export function nextTheme(theme: Theme): Theme {
  return THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
}
