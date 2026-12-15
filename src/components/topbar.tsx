import { cookies } from 'next/headers';
import { SignOut } from '@/components/sign-out';
import { ThemeToggle } from '@/components/theme-toggle';
import { parseTheme, THEME_COOKIE } from '@/domain/theme';

export async function Topbar({ title }: { title: string }) {
  const theme = parseTheme((await cookies()).get(THEME_COOKIE)?.value);
  return (
    <header className="topbar">
      <strong>{title}</strong>
      <span className="topbar-actions">
        <ThemeToggle initial={theme} />
        <SignOut className="button small ghost" />
      </span>
    </header>
  );
}
