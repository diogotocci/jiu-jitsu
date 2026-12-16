import { LayoutDashboard, UserRound } from 'lucide-react';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { SignOut } from '@/components/sign-out';
import { ThemeToggle } from '@/components/theme-toggle';
import { parseTheme, THEME_COOKIE } from '@/domain/theme';

/** `switchTo` links a team member who also trains between the panel and their own student view. */
export async function Topbar({ title, switchTo }: { title: string; switchTo?: { href: '/aluno' | '/professor'; label: string } }) {
  const theme = parseTheme((await cookies()).get(THEME_COOKIE)?.value);
  const SwitchIcon = switchTo?.href === '/aluno' ? UserRound : LayoutDashboard;
  return (
    <header className="topbar">
      <strong>{title}</strong>
      <span className="topbar-actions">
        {switchTo ? (
          <Link className="icon-button" href={switchTo.href} aria-label={switchTo.label} title={switchTo.label}>
            <SwitchIcon size={20} aria-hidden />
          </Link>
        ) : null}
        <ThemeToggle initial={theme} />
        <SignOut className="button small ghost" />
      </span>
    </header>
  );
}
