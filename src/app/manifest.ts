import type { MetadataRoute } from 'next';

/** Lets the app be installed on the home screen and open full screen, like a native app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Davi Caramalho Jiu-Jitsu',
    short_name: 'Jiu-Jitsu',
    description: 'Presenças, feedback e progresso dos treinos.',
    lang: 'pt-BR',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#ffffff',
    theme_color: '#8a1820',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/logo.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
