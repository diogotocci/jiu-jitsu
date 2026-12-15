import { describe, expect, it } from 'vitest';
import { nextTheme, parseTheme } from './theme';

describe('theme', () => {
  it('falls back to automatic for unknown values', () => {
    expect(parseTheme(undefined)).toBe('auto');
    expect(parseTheme('blue')).toBe('auto');
    expect(parseTheme('dark')).toBe('dark');
  });

  it('cycles automatic, light, dark', () => {
    expect(nextTheme('auto')).toBe('light');
    expect(nextTheme('light')).toBe('dark');
    expect(nextTheme('dark')).toBe('auto');
  });
});
