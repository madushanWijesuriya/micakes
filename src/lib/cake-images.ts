import type { ImageMetadata } from 'astro';
import type { Cake } from '../data/cakes';

// One resolver for every page, so all cake photos go through Astro <Image> the same way (SEO #11).
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/cakes/*.jpeg', { eager: true });

export function cakeImage(cake: Cake): ImageMetadata {
  const mod = files[`../assets/cakes/${cake.file}`];
  if (!mod) throw new Error(`Missing photo src/assets/cakes/${cake.file}`);
  return mod.default;
}
