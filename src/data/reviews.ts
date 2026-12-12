/**
 * Customer reviews (T09). SAMPLE until the owner sends real ones: typed out from WhatsApp with the
 * customer's OK, `name` like "Nadeesha, Nugegoda", optional `month` like "November 2026", `sample: false`.
 * Sample reviews show on the page but never in `Review` JSON-LD. No ratings, no prices.
 */
export interface Review {
  sample: boolean;
  name: string;
  text: string;
  month?: string;
}

export const reviews: Review[] = [
  { sample: true, name: 'Sample customer', text: 'Ordering on WhatsApp was quick and easy. I sent the cake I liked and got a reply the same day.' },
  { sample: true, name: 'Sample customer', text: 'The cake looked just like the photo and tasted lovely. Picking it up in Nugegoda was simple.' },
  { sample: true, name: 'Sample customer', text: 'I asked for a custom cake and Mi Cakes explained everything clearly on WhatsApp before I confirmed.' },
];
