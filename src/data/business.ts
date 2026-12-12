/**
 * Single source of truth for business details (NAP, SEO #4). Values from docs/PRD.md.
 * Fields marked null are owner input still to come. Never guess them.
 */
export interface Business {
  name: string;
  tagline: string;
  /** International format, digits only, e.g. 9477xxxxxxx. */
  whatsapp: string | null;
  /** Display / schema phone, e.g. +94 77 xxx xxxx. */
  telephone: string | null;
  /** Area only: the owner does not publish a street address. */
  address: {
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  } | null;
  /** Delivery area, shown in the footer and as schema areaServed. */
  areaServed: string;
  /** Opening hours (T08). `sample: true` shows them on the page but keeps them out of JSON-LD. */
  hours: BusinessHours | null;
}

export interface BusinessHours {
  /** SAMPLE until the owner confirms: shown on the site, never in `openingHours` schema. */
  sample: boolean;
  /** Visible text on Contact and in the footer. */
  display: string;
  /** schema.org `openingHours` strings, e.g. `Mo-Sa 09:00-18:00`. */
  schema: string[];
}

export const business: Business = {
  name: 'Mi Cakes',
  tagline: 'Bringing Your Imaginations to Life',
  whatsapp: '94758573043',
  telephone: '+94 75 857 3043',
  address: {
    addressLocality: 'Nugegoda',
    addressRegion: 'Western Province',
    addressCountry: 'LK',
  },
  areaServed: 'Colombo District',
  // SAMPLE (T08): ask the owner. Set `sample: false` once confirmed and `openingHours` turns on in the schema.
  hours: { sample: true, display: 'Monday to Saturday, 9:00 am to 6:00 pm', schema: ['Mo-Sa 09:00-18:00'] },
};

export const isBusinessComplete =
  business.whatsapp !== null && business.telephone !== null && business.address !== null;

/** One wording for the location everywhere it is shown (NAP consistency). */
export const locationLine = business.address
  ? `${business.address.addressLocality} · delivering across ${business.areaServed}`
  : `Delivering across ${business.areaServed}`;
