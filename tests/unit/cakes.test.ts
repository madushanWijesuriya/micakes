import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CATEGORIES, SHOWN_CATEGORIES, cakes, cakesIn, plainCakeFor } from '../../src/data/cakes';
import { FLAVOURS, ICINGS } from '../../src/data/menu';
import { findPriceText } from '../../src/lib/price-guard';

const PHOTOS = join(process.cwd(), 'src/assets/cakes');
const CUTOUTS = join(process.cwd(), 'src/assets/cutouts');

/** Cutouts made before their real photo is on the site (the real photo is HEIC or not picked yet). */
const CUTOUTS_WAITING = ['chocolate-happy-birthday-dad-cake', 'peach-macaron-drip-birthday-cake', 'single-yellow-rose-cupcake'];

describe('categories (PRD v2)', () => {
  it('are the 7 PRD v2 categories and URLs, in filter order', () => {
    expect(CATEGORIES.map((c) => c.slug)).toEqual([
      'birthday-cakes',
      'kids-cakes',
      'theme-cakes',
      'anniversary-cakes',
      'bento-cakes',
      'cupcakes',
      'plain-cakes',
    ]);
  });

  it('each has a keyword, a singular WhatsApp label and SEO copy', () => {
    for (const c of CATEGORIES) {
      expect(c.keyword, c.slug).toBeTruthy();
      expect(c.label, c.slug).toMatch(/^[a-z]/);
      expect(c.h1.toLowerCase(), c.slug).toContain(c.keyword);
      expect(c.description.toLowerCase(), c.slug).toContain(c.keyword);
      expect(findPriceText(`${c.title}\n${c.h1}\n${c.description}\n${c.intro}`), c.slug).toBeNull();
    }
  });

  it('get a page only when they have cakes (no empty pages)', () => {
    expect(SHOWN_CATEGORIES.map((c) => c.slug)).toEqual(CATEGORIES.filter((c) => cakesIn(c.slug).length > 0).map((c) => c.slug));
    for (const c of SHOWN_CATEGORIES) expect(cakesIn(c.slug).some((k) => k.photo), c.slug).toBe(true);
  });
});

describe('cakes', () => {
  it('have unique slugs, photos and sources', () => {
    const photos = cakes.flatMap((c) => (c.photo ? [c.photo] : []));
    const sources = cakes.flatMap((c) => (c.source ? [c.source] : []));
    expect(new Set(cakes.map((c) => c.slug)).size).toBe(cakes.length);
    expect(new Set(photos).size).toBe(photos.length);
    expect(new Set(sources).size).toBe(sources.length);
  });

  it.each(cakes)('$slug has a valid category, icing and SEO-ready photo (SEO #3)', (cake) => {
    expect(CATEGORIES.map((c) => c.slug)).toContain(cake.category);
    expect(ICINGS).toContain(cake.icing);
    expect(cake.name.trim()).toBeTruthy();
    expect(cake.alt.trim().length).toBeGreaterThan(15);
    if (cake.category !== 'plain-cakes') expect(cake.photo, 'only plain cakes may wait for a photo').toBeTruthy();
    if (cake.photo) {
      // Keyword file name: kebab-case, says cake(s)/cupcake(s), no camera-style names.
      expect(cake.photo).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*\.jpe?g$/);
      expect(cake.photo).toMatch(/cake/);
      expect(cake.photo).not.toMatch(/^(img|cake)-?\d/i);
      expect(existsSync(join(PHOTOS, cake.photo)), cake.photo).toBe(true);
    }
    if (cake.cutout) expect(existsSync(join(CUTOUTS, `${cake.cutout}.webp`)), cake.cutout).toBe(true);
  });

  it('use every cutout, except the ones still waiting for their real photo', () => {
    const files = readdirSync(CUTOUTS).map((f) => f.replace(/\.webp$/, ''));
    const used = cakes.flatMap((c) => (c.cutout ? [c.cutout] : []));
    expect([...used, ...CUTOUTS_WAITING].sort()).toEqual(files.sort());
  });

  it('leave no unused photo in src/assets/cakes', () => {
    expect(readdirSync(PHOTOS).sort()).toEqual(cakes.flatMap((c) => (c.photo ? [c.photo] : [])).sort());
  });

  it('have a plain cake for every flavour, and only plain cakes carry a flavour', () => {
    for (const f of FLAVOURS) {
      const plain = plainCakeFor(f);
      expect(plain?.category, f).toBe('plain-cakes');
      expect(plain?.flavour, f).toBe(f);
    }
    expect(cakesIn('plain-cakes')).toHaveLength(FLAVOURS.length);
    for (const c of cakes) expect(Boolean(c.flavour), c.slug).toBe(c.category === 'plain-cakes');
  });

  it('carry no price field or price text (SEO #10)', () => {
    for (const cake of cakes) {
      expect(Object.keys(cake).join(' ')).not.toMatch(/price|cost|offer/i);
      expect(findPriceText(`${cake.name}\n${cake.alt}`), cake.slug).toBeNull();
    }
  });
});
