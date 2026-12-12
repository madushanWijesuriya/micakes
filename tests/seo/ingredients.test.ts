/** T05: every cake with ingredients renders them, on the built site. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { SHOWN_CATEGORIES, cakes } from '../../src/data/cakes';
import { ALLERGEN_NOTE, ingredientsFor } from '../../src/data/ingredients';

const page = (path: string) => parse(readFileSync(join(process.cwd(), 'dist', path, 'index.html'), 'utf8'));

describe('ingredients on cake cards', () => {
  const pages = ['/', '/cakes/', ...SHOWN_CATEGORIES.map((c) => `/cakes/${c.slug}/`)];
  it.each(pages)('%s shows each cake\'s ingredients and the allergen note', (path) => {
    const root = page(path);
    const cards = root.querySelectorAll('article[data-cake]');
    expect(cards.length).toBeGreaterThan(0);
    for (const card of cards) expect(card.querySelector('summary')?.textContent).toContain('Ingredients');
    for (const card of cards) {
      const cake = cakes.find((c) => c.slug === card.getAttribute('data-cake'))!;
      expect(card.querySelector('[data-ingredients-list]')?.textContent, cake.slug).toBe(ingredientsFor(cake));
      expect(card.querySelector('[data-allergen]')?.textContent).toBe(ALLERGEN_NOTE);
    }
  });
  it('keeps ingredients out of JSON-LD', () => {
    const ld = page('/cakes/').querySelectorAll('script[type="application/ld+json"]').map((s) => s.textContent).join('');
    expect(ld).not.toMatch(/ingredient|allergen/i);
  });
});
