import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { LAVENDER } from '../../lib/brand';
import sharp from 'sharp';

const LOGO_MARK = fileURLToPath(new URL('../../../assets/raw/logo/logo-mark.png', import.meta.url));

// Logo mark (butterfly + cake, no wordmark) on lavender. Maskable keeps the mark in the 80% safe zone.
const ICONS: Record<string, { size: number; mark: number }> = {
  'icon-192': { size: 192, mark: 0.86 },
  'icon-512': { size: 512, mark: 0.86 },
  'icon-maskable-512': { size: 512, mark: 0.6 },
};

export const getStaticPaths: GetStaticPaths = () => Object.keys(ICONS).map((name) => ({ params: { name } }));

export const GET: APIRoute = async ({ params }) => {
  const { size, mark } = ICONS[params.name as string];
  const markSize = Math.round(size * mark);
  const logo = await sharp(await readFile(LOGO_MARK))
    .resize(markSize, markSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();
  const png = await sharp({
    create: { width: size, height: size, channels: 4, background: LAVENDER },
  })
    .composite([{ input: logo, gravity: 'center' }])
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
