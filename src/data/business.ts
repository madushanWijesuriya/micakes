/**
 * Single source of truth for business details (NAP, SEO #4).
 * Fields marked null are owner input, filled in task P0. Never guess them.
 */
export interface Business {
  name: string;
  tagline: string;
  /** International format, digits only, e.g. 9477xxxxxxx. */
  whatsapp: string | null;
  /** Display / schema phone, e.g. +94 77 xxx xxxx. */
  telephone: string | null;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressCountry: string;
  } | null;
}

export const business: Business = {
  name: 'Mi Cakes',
  tagline: 'Bringing Your Imaginations to Life',
  whatsapp: null,
  telephone: null,
  address: null,
};

export const isBusinessComplete =
  business.whatsapp !== null && business.telephone !== null && business.address !== null;
