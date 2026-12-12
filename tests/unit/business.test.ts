import { describe, expect, it } from 'vitest';
import { business, isBusinessComplete } from '../../src/data/business';
import { bakerySchema } from '../../src/lib/schema';

describe('business data (PRD)', () => {
  it('is complete', () => {
    expect(isBusinessComplete).toBe(true);
  });

  it('uses the owner WhatsApp number in both formats', () => {
    expect(business.whatsapp).toBe('94758573043');
    expect(business.telephone).toBe('+94 75 857 3043');
    expect(business.telephone?.replace(/\D/g, '')).toBe(business.whatsapp);
  });

  it('gives the area only, no street address', () => {
    expect(business.address).toEqual({
      addressLocality: 'Nugegoda',
      addressRegion: 'Western Province',
      addressCountry: 'LK',
    });
    expect(business.areaServed).toBe('Colombo District');
  });
});

describe('bakerySchema (SEO #4)', () => {
  const schema = bakerySchema(new URL('https://example.com/'), 'https://example.com/logo.png');

  it('carries the shared NAP and service area', () => {
    expect(schema).toMatchObject({
      '@type': 'Bakery',
      name: 'Mi Cakes',
      telephone: '+94 75 857 3043',
      address: { '@type': 'PostalAddress', addressLocality: 'Nugegoda', addressCountry: 'LK' },
      areaServed: { '@type': 'AdministrativeArea', name: 'Colombo District' },
    });
  });

  it('has no offers or price fields', () => {
    const json = JSON.stringify(schema);
    expect(json).not.toMatch(/offers|price/i);
  });
});

describe('opening hours (T08, sample mode)', () => {
  const real = { sample: false, display: 'Mon to Sat, 9:00 am to 6:00 pm', schema: ['Mo-Sa 09:00-18:00'] };
  const site = new URL('https://example.com/');

  it('are marked sample for now', () => {
    expect(business.hours?.sample).toBe(true);
  });

  it('are left out of the Bakery JSON-LD while sample', () => {
    expect(bakerySchema(site, 'x')).not.toHaveProperty('openingHours');
    expect(bakerySchema(site, 'x', { ...real, sample: true })).not.toHaveProperty('openingHours');
  });

  it('turn on in the Bakery JSON-LD once a real value is set', () => {
    expect(bakerySchema(site, 'x', real)).toMatchObject({ openingHours: ['Mo-Sa 09:00-18:00'] });
  });
});
