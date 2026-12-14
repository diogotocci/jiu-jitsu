'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavBar({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname();
  // The first link is the home of the area and should only match exactly.
  const isCurrent = (href: string, index: number) =>
    index === 0 ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="navbar" aria-label="Menu">
      {links.map((link, index) => (
        <Link key={link.href} href={link.href} aria-current={isCurrent(link.href, index) ? 'page' : undefined}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
