import type { Metadata, Viewport } from 'next';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import './globals.css';

const body = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body' });
const condensed = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-condensed' });

export const metadata: Metadata = {
  title: 'Davi Caramalho Jiu-Jitsu',
  description: 'Presenças e feedback dos treinos.',
};

export const viewport: Viewport = {
  themeColor: '#8a1820',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${condensed.variable}`}>
      <body>{children}</body>
    </html>
  );
}
