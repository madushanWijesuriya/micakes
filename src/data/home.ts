import { cakes, type Cake } from './cakes';

/** Home copy. Keywords from PRD: main "cake nugegoda"; also cake near me, cake maharagama, cake delivery. */
export const HOME = {
  title: 'Mi Cakes | Homemade Cake Nugegoda & Cake Delivery',
  description:
    'Homemade cake Nugegoda: birthday, wedding and custom design cakes by Mi Cakes, with cake delivery across Colombo District. Ask the price on WhatsApp.',
  h1: 'Homemade cakes from Nugegoda',
  lede: 'Bringing your imaginations to life: birthday, wedding and custom design cakes, made to order and delivered across Colombo District.',
  recentIntro:
    'Looking for a cake near me? Mi Cakes bakes in Nugegoda, with cake delivery to Maharagama and across Colombo District. Every design can be changed for you.',
};

const pick = (slugs: string[]): Cake[] =>
  slugs.map((slug) => {
    const cake = cakes.find((c) => c.slug === slug);
    if (!cake) throw new Error(`Unknown cake ${slug}`);
    return cake;
  });

/** Hero strip: 5 photos across the categories (3:4 sources only). */
export const heroCakes = pick([
  'pink-butterfly-birthday-cake',
  'two-tier-rose-wedding-cake',
  'unicorn-custom-cake',
  'green-white-rose-cupcakes',
  'chocolate-drip-birthday-cake',
]);

/** "Recently made" row: 8 cakes, two per category. */
export const recentCakes = pick([
  'colourful-rose-birthday-cake',
  'makeup-theme-custom-cake',
  'ring-topper-wedding-cake',
  'green-birthday-cake-and-cupcakes',
  'crown-birthday-cake',
  'teddy-bear-first-birthday-custom-cake',
  'red-heart-anniversary-cake',
  'cupcake-gift-box',
]);
