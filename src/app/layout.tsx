import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import { parseTheme, THEME_COOKIE } from '@/domain/theme';
import './globals.css';

const body = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body' });
const condensed = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-condensed' });

export const metadata: Metadata = {
  title: 'Davi Caramalho Jiu-Jitsu',
  description: 'Presenças e feedback dos treinos.',
  // Name and full-screen mode when added to the iPhone home screen.
  appleWebApp: { capable: true, title: 'Jiu-Jitsu', statusBarStyle: 'default' },
};

export const viewport: Viewport = {
  // Fixed zoom, like a native app (Diogo's request). Inputs use 16px text so iOS does not zoom in on focus.
  maximumScale: 1,
  // Content reaches the home indicator area; the tab bar pads itself with env(safe-area-inset-bottom).
  viewportFit: 'cover',
  userScalable: false,
  themeColor: '#8a1820',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = parseTheme((await cookies()).get(THEME_COOKIE)?.value);
  return (
    <html lang="pt-BR" className={`${body.variable} ${condensed.variable}`} data-theme={theme === 'auto' ? undefined : theme}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
