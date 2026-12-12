import type { APIRoute } from 'astro';
import { business } from '../data/business';
import { PLUM, LAVENDER } from '../lib/brand';

export const GET: APIRoute = () => {
  const manifest = {
    name: business.name,
    short_name: business.name,
    description: 'Custom cakes in Sri Lanka. Order on WhatsApp.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    theme_color: PLUM,
    background_color: LAVENDER,
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(JSON.stringify(manifest), {
    headers: { 'Content-Type': 'application/manifest+json' },
  });
};
