import type { ImageMetadata } from 'astro';

// Edited cake cutouts with a transparent background (DESIGN.md "Images"). T12's `npm run photos`
// writes WebP here; until then the PNGs that already had real transparency are copied in unchanged.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/cutouts/*.{png,webp}', { eager: true });

function find(slug: string) {
  return files[`../assets/cutouts/${slug}.webp`] ?? files[`../assets/cutouts/${slug}.png`];
}

export function hasCutout(slug: string): boolean {
  return find(slug) !== undefined;
}

export function cutoutImage(slug: string): ImageMetadata {
  const mod = find(slug);
  if (!mod) throw new Error(`Missing cutout src/assets/cutouts/${slug}.webp`);
  return mod.default;
}
