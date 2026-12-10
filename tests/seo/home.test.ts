/** T04: home page, checked on the built site. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { CATEGORIES } from '../../src/data/cakes';
import { CTA_LABEL, generalMessage } from '../../src/lib/whatsapp';

const root = parse(readFileSync(join(process.cwd(), 'dist/index.html'), 'utf8'));
const main = root.querySelector('main')!;

describe('home', () => {
  // Agreed loose match (as on T03 pages): the h1 reads naturally; the exact "cake nugegoda" is in the title.
  it('h1 names cakes and Nugegoda (SEO #2)', () => {
    const h1 = root.querySelector('h1')!.textContent.toLowerCase();
    expect(h1).toContain('cake');
    expect(h1).toContain('nugegoda');
  });

  it('hero has 5 photos, only the first two eager and high priority', () => {
    const imgs = main.querySelectorAll('[data-hero-strip] img');
    expect(imgs).toHaveLength(5);
    expect(imgs.map((i) => i.getAttribute('loading'))).toEqual(['eager', 'eager', 'lazy', 'lazy', 'lazy']);
    expect(imgs.map((i) => i.getAttribute('fetchpriority') ?? null)).toEqual(['high', 'high', null, null, null]);
  });

  it('hero has the general on-dark WhatsApp CTA', () => {
    const a = main.querySelector('section a[href^="https://wa.me/"]')!;
    expect(a.textContent.trim()).toBe(CTA_LABEL);
    expect(decodeURIComponent(new URL(a.getAttribute('href')!).searchParams.get('text')!)).toBe(generalMessage());
  });

  it('explains ordering in 3 fixed steps', () => {
    const steps = main.querySelectorAll('[data-steps] > li h3').map((h) => h.textContent.trim());
    expect(steps).toEqual(['Pick a cake', 'Message us on WhatsApp', 'Get your price']);
  });

  it('links a chip to every category and shows recently made cakes', () => {
    const hrefs = main.querySelectorAll('a').map((a) => a.getAttribute('href'));
    for (const c of CATEGORIES) expect(hrefs).toContain(`/cakes/${c.slug}/`);
    expect(main.querySelectorAll('[data-cake]')).toHaveLength(8);
  });

  it('shows no reviews section until real reviews exist', () => {
    expect(main.querySelector('[data-reviews]')).toBeNull();
  });
});
