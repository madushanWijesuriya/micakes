/**
 * "About Mi Cakes" card on /contact/ (T07). Shown unchanged.
 * SAMPLE: written by Claude from PRD facts only. Replace `story` with the owner's own text,
 * set `sample: false`, and optionally add `photo` (an imported image + alt text).
 */
export interface About {
  sample: boolean;
  /** One string per paragraph. */
  story: string[];
  /** Imported image (e.g. `import me from '../assets/owner.jpg'`) plus alt text. */
  photo: { src: ImageMetadata; alt: string } | null;
}

export const about: About = {
  sample: true,
  story: [
    'Mi Cakes is based in Nugegoda. Pick a cake you like on this site and send us a message on WhatsApp with the date you need it. We tell you the price there.',
    'We deliver across Colombo District, or you can pick up in Nugegoda. Please order at least 4 days ahead.',
  ],
  photo: null,
};
