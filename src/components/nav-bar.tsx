'use client';

import { CalendarCheck, CalendarDays, SlidersHorizontal, UserCog, Users } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Icons are picked by name because the links come from a server component.
const ICONS = { classes: CalendarCheck, students: Users, schedule: CalendarDays, rules: SlidersHorizontal, team: UserCog };
export type NavIcon = keyof typeof ICONS;

export function NavBar({ links }: { links: { href: string; label: string; icon: NavIcon }[] }) {
  const pathname = usePathname();
  // The first link is the home of the area and should only match exactly.
  const isCurrent = (href: string, index: number) =>
    index === 0 ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="navbar" aria-label="Menu">
      {links.map((link, index) => {
        const Icon = ICONS[link.icon];
        return (
          <Link key={link.href} href={link.href} aria-current={isCurrent(link.href, index) ? 'page' : undefined}>
            <Icon size={22} aria-hidden />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
