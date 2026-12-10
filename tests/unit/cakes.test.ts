import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CATEGORIES, cakes, cakesIn } from '../../src/data/cakes';
import { findPriceText } from '../../src/lib/price-guard';

const ASSETS = join(process.cwd(), 'src/assets/cakes');

describe('categories (PRD)', () => {
  it('match the PRD URLs', () => {
    expect(CATEGORIES.map((c) => c.slug)).toEqual([
      'birthday-cakes',
      'wedding-cakes',
      'cupcakes',
      'custom-design-cakes',
    ]);
  });

  it('each has a keyword, a singular WhatsApp label and at least 3 cakes', () => {
    for (const c of CATEGORIES) {
      expect(c.keyword, c.slug).toBeTruthy();
      expect(c.label, c.slug).toMatch(/^[a-z]/);
      expect(cakesIn(c.slug).length, c.slug).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('cakes', () => {
  it('have unique slugs and files', () => {
    expect(new Set(cakes.map((c) => c.slug)).size).toBe(cakes.length);
    expect(new Set(cakes.map((c) => c.file)).size).toBe(cakes.length);
    expect(new Set(cakes.map((c) => c.source)).size).toBe(cakes.length);
  });

  it.each(cakes)('$slug is complete and SEO-ready (SEO #3)', (cake) => {
    expect(CATEGORIES.map((c) => c.slug)).toContain(cake.category);
    expect(cake.name.trim()).toBeTruthy();
    expect(cake.alt.trim().length).toBeGreaterThan(15);
    // Keyword file name: kebab-case, says cake(s)/cupcake(s), no camera-style names.
    expect(cake.file).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*\.jpe?g$/);
    expect(cake.file).toMatch(/cake/);
    expect(cake.file).not.toMatch(/^(img|cake)-?\d/i);
    expect(existsSync(join(ASSETS, cake.file)), cake.file).toBe(true);
  });

  it('leave no unused photo in src/assets/cakes', () => {
    expect(readdirSync(ASSETS).sort()).toEqual(cakes.map((c) => c.file).sort());
  });

  it('carry no price field or price text (SEO #10)', () => {
    for (const cake of cakes) {
      expect(Object.keys(cake).join(' ')).not.toMatch(/price|cost|offer/i);
      expect(findPriceText(`${cake.name}\n${cake.alt}`), cake.slug).toBeNull();
    }
  });
});
