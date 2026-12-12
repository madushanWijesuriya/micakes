/** T08: contact page, checked on the built site. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { business, locationLine } from '../../src/data/business';

const html = readFileSync(join(process.cwd(), 'dist/contact/index.html'), 'utf8');
const root = parse(html);
const ld = root
  .querySelectorAll('script[type="application/ld+json"]')
  .map((s) => JSON.parse(s.textContent) as Record<string, unknown> & { itemListElement?: { name: string }[] });
const tel = `tel:+${business.whatsapp}`;

describe('/contact/', () => {
  it('uses the PRD keyword "cake delivery" in title and h1', () => {
    expect(root.querySelector('title')?.textContent.toLowerCase()).toContain('cake delivery');
    expect(root.querySelector('h1')?.textContent.toLowerCase()).toContain('cake delivery');
  });

  it('has a WhatsApp CTA and a Call pill with the business phone', () => {
    expect(root.querySelector('main a[href^="https://wa.me/94758573043"]')).not.toBeNull();
    const call = root.querySelector(`main a[href="${tel}"][data-call]`);
    expect(call?.textContent).toContain('Call');
    expect(call?.textContent).toContain(business.telephone!);
  });

  it('shows the shared NAP and hours', () => {
    const text = root.querySelector('main')!.textContent.replace(/\s+/g, ' ');
    expect(text).toContain(business.telephone!);
    expect(text).toContain('Nugegoda — delivering across Colombo District');
    expect(locationLine).toBe('Nugegoda · delivering across Colombo District');
    expect(text).toContain(business.hours!.display);
  });

  it('shows the hours in the footer too', () => {
    expect(root.querySelector('footer')!.textContent).toContain(business.hours!.display);
  });

  it('has no iframe on page load, only a click-to-load map button and a plain link', () => {
    expect(root.querySelector('iframe')).toBeNull();
    expect(root.querySelector('[data-map] button[data-map-load]')).not.toBeNull();
    expect(root.querySelector('[data-map] a[href^="https://www.google.com/maps"]')).not.toBeNull();
  });

  it('has no openingHours in JSON-LD while hours are sample', () => {
    expect(business.hours?.sample).toBe(true);
    expect(ld.find((d) => d['@type'] === 'Bakery')).not.toHaveProperty('openingHours');
  });

  it('has a Home > Contact breadcrumb (SEO #5) and the three step cards', () => {
    expect(ld.find((d) => d['@type'] === 'BreadcrumbList')?.itemListElement?.map((i) => i.name)).toEqual(['Home', 'Contact']);
    expect(root.querySelectorAll('[data-steps] li')).toHaveLength(3);
  });

  it('is in the header nav', () => {
    expect(root.querySelector('header nav a[href="/contact/"]')?.textContent.trim()).toBe('Contact');
  });
});
