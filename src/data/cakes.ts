/**
 * Cake catalogue (T02). Photos come from assets/raw/photos/ (owner's order photos),
 * copied to src/assets/cakes/ under keyword file names (SEO #3). No price fields, ever.
 *
 * Left out on purpose: cake-21, 28, 50, 57, 58, 59, 60 (near-duplicates of photos used here),
 * cake-48 (cigarette theme) and cake-61 (blurry overhead shot).
 */

/** Shared closing line for category intros (PRD: made to order in Nugegoda, delivered across Colombo District). */
const ORDER_LINE = 'Made to order in Nugegoda and delivered across Colombo District. Message us on WhatsApp for the price.';

export const CATEGORIES = [
  {
    slug: 'birthday-cakes',
    name: 'Birthday Cakes',
    keyword: 'birthday cake near me',
    label: 'birthday cake',
    title: 'Birthday Cakes in Nugegoda & Colombo | Mi Cakes',
    h1: 'Birthday cake near me? Order in Nugegoda',
    description: 'Birthday cake near me in Nugegoda: butterfly, rose, chocolate and number cakes by Mi Cakes. Delivered across Colombo District. Ask the price on WhatsApp.',
    intro: `Butterflies, roses, chocolate drips and gold toppers, each one made for the birthday. ${ORDER_LINE}`,
  },
  {
    slug: 'wedding-cakes',
    name: 'Wedding & Anniversary Cakes',
    keyword: 'wedding cake',
    label: 'wedding or anniversary cake',
    title: 'Wedding Cakes & Anniversary Cakes in Nugegoda | Mi Cakes',
    h1: 'Wedding cake and anniversary cakes',
    description: 'Wedding cake, engagement and anniversary cakes by Mi Cakes, Nugegoda. Tiered, ring topper and rose designs, delivered across Colombo District.',
    intro: `Tiered roses, ring toppers and cakes for every anniversary. ${ORDER_LINE}`,
  },
  {
    slug: 'cupcakes',
    name: 'Cupcakes',
    keyword: 'cup cakes',
    label: 'cupcake order',
    title: 'Cup Cakes & Wedding Cup Cakes in Nugegoda | Mi Cakes',
    h1: 'Cup cakes and wedding cup cakes',
    description: 'Cup cakes and wedding cup cakes by Mi Cakes, Nugegoda: rose cupcake boxes, gift boxes and bulk orders for events across Colombo District.',
    intro: `Rose cupcake boxes, single gift boxes and bulk orders for weddings and events. ${ORDER_LINE}`,
  },
  {
    slug: 'custom-design-cakes',
    name: 'Custom Design Cakes',
    keyword: 'custom design cake',
    label: 'custom design cake',
    title: 'Custom Design Cakes in Nugegoda & Colombo | Mi Cakes',
    h1: 'Custom design cake, made your way',
    description: 'Custom design cake by Mi Cakes, Nugegoda: unicorns, teddy bears, tuxedos, makeup and gym themes. Send your idea on WhatsApp. Colombo District delivery.',
    intro: `Unicorns, teddy bears, tuxedos, makeup kits: tell us the idea and we bring it to life. ${ORDER_LINE}`,
  },
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CAKES_INDEX = {
  title: 'Cakes in Sri Lanka, made in Nugegoda | Mi Cakes',
  h1: 'Cakes in Sri Lanka, made in Nugegoda',
  description: 'Birthday, wedding and custom design cakes and cup cakes by Mi Cakes, Nugegoda. Delivered across Colombo District. Order or ask the price on WhatsApp.',
  intro: 'Pick a category to see cakes we have made. Every cake is made to order, so any design can be changed for you.',
};

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export interface Cake {
  slug: string;
  name: string;
  category: CategorySlug;
  /** File in src/assets/cakes/. */
  file: string;
  alt: string;
  /** Original photo in assets/raw/photos/, for tracing back. */
  source: string;
}

type Row = [source: number, slug: string, name: string, category: CategorySlug, alt: string];

const B: CategorySlug = 'birthday-cakes';
const W: CategorySlug = 'wedding-cakes';
const C: CategorySlug = 'cupcakes';
const D: CategorySlug = 'custom-design-cakes';

// Order within a category = display order.
const rows: Row[] = [
  // Birthday
  [1, 'pink-butterfly-birthday-cake', 'Pink butterfly birthday cake', B, 'Pink and white birthday cake with purple butterflies and a gold Happy Birthday topper'],
  [24, 'colourful-rose-birthday-cake', 'Colourful rose birthday cake', B, 'Orange birthday cake topped with purple, pink and yellow piped roses'],
  [26, 'chocolate-drip-birthday-cake', 'Chocolate drip birthday cake', B, 'White birthday cake with a chocolate drip, chocolate pieces and a gold Happy Birthday topper'],
  [27, 'crown-birthday-cake', 'Crown birthday cake', B, 'Cream birthday cake with a silver crown topper'],
  [9, 'black-gold-butterfly-birthday-cake', 'Black and gold butterfly cake', B, 'Black birthday cake with gold butterflies, gold pearls and Birthday Queen lettering'],
  [6, 'purple-star-birthday-cake', 'Purple star birthday cake', B, 'Lilac birthday cake with gold pearls and a cluster of gold star toppers'],
  [3, 'teal-ombre-birthday-cake', 'Teal ombre birthday cake', B, 'Tall cream and teal ombre birthday cake with a gold Happy Birthday topper'],
  [29, 'turquoise-gold-birthday-cake', 'Turquoise and gold birthday cake', B, 'Turquoise birthday cake with gold balls and a gold Happy Birthday topper'],
  [41, 'red-rose-my-love-birthday-cake', 'Red rose My Love cake', B, 'White birthday cake with red roses, white hearts, a red bow and My Love lettering'],
  [34, 'oreo-strawberry-chocolate-cake', 'Oreo strawberry chocolate cake', B, 'Chocolate cake topped with Oreo biscuits and fresh strawberries'],
  [2, 'square-chocolate-truffle-birthday-cake', 'Square chocolate truffle cake', B, 'Square chocolate birthday cake topped with chocolate truffles and small white flowers'],
  [4, 'square-rose-birthday-cake', 'Square rose birthday cake', B, 'Square birthday cake covered in pink and yellow piped roses with gold butterflies'],
  [5, 'pink-pearl-butterfly-birthday-cake', 'Pink butterfly and pearl cake', B, 'Pink birthday cake with lilac butterflies and pearls on a named cake board'],
  [7, 'pink-butterfly-candle-birthday-cake', 'Pink butterfly cake with gold candles', B, 'Pink birthday cake with white and lilac butterflies, pearls and tall gold candles'],
  [14, 'square-cream-flower-birthday-cake', 'Square cream flower cake', B, 'Square cream birthday cake with pink piped flowers and Happy Birthday writing'],
  [16, 'coral-pearl-birthday-cake', 'Coral pearl birthday cake', B, 'Small coral pink birthday cake with white pearls and a piped border'],
  [20, 'gold-number-birthday-cake', 'Gold number birthday cake', B, 'Cream and orange birthday cake with gold Happy Birthday lettering and a gold 23 topper'],
  [23, 'orange-heart-birthday-cake', 'Orange heart birthday cake', B, 'Tall orange birthday cake with pink hearts and Happy B Day lettering on the board'],
  [25, 'red-heart-birthday-cake', 'Red heart birthday cake', B, 'Cream birthday cake with red hearts and gold pearls'],
  [33, 'square-pink-rose-wreath-cake', 'Square pink rose cake', B, 'Large square cream cake with pink roses and a gold wreath topper'],
  [36, 'purple-flower-birthday-cake', 'Purple flower birthday cake', B, 'Round cream birthday cake with purple roses, green leaves and gold lettering'],
  [39, 'square-yellow-flower-birthday-cake', 'Square yellow flower cake', B, 'Square birthday cake with yellow and white piped flowers and a pink butterfly'],
  [40, 'pink-floral-birthday-cake', 'Pink floral birthday cake', B, 'White birthday cake covered in small pink and red piped flowers'],
  [42, 'chocolate-buttercream-birthday-cake', 'Chocolate buttercream cake', B, 'Chocolate buttercream cake with gold lettering and chocolate chips'],
  [43, 'pastel-rose-birthday-cake', 'Pastel rose birthday cake', B, 'Pink birthday cake topped with lilac and yellow piped roses'],
  [44, 'square-chocolate-flake-birthday-cake', 'Square chocolate flake cake', B, 'Square chocolate flake cake with cream flowers and a gold Happy Birthday topper'],
  [46, 'yellow-bow-birthday-cake', 'Yellow bow birthday cake', B, 'Yellow birthday cake with black bows, small black hearts and 30 lettering'],
  [47, 'purple-black-rose-birthday-cake', 'Purple and black rose cake', B, 'Square black cake with purple and black roses, butterflies and birthday lettering'],
  [52, 'blue-white-birthday-cake', 'Blue and white birthday cake', B, 'White birthday cake with blue piped flowers and gold lettering'],

  // Wedding & anniversary
  [12, 'two-tier-rose-wedding-cake', 'Two-tier rose wedding cake', W, 'Two-tier white wedding cake with red and white roses'],
  [18, 'ring-topper-wedding-cake', 'Ring topper wedding cake', W, 'White cake with gold initials and a gold double ring topper'],
  [56, 'mr-and-mrs-to-be-wedding-cake', 'Mr & Mrs to be cake', W, 'Cream cake with silver pearls and Mr & Mrs to be lettering'],
  [37, 'peach-rose-anniversary-cake', 'Peach rose anniversary cake', W, 'Cream cake topped with peach roses and Happy Anniversary lettering'],
  [35, 'silhouette-25th-anniversary-cake', '25th anniversary cake', W, 'Black and white striped cake with red roses and a 25 silhouette topper'],
  [13, 'red-heart-anniversary-cake', 'Red heart anniversary cake', W, 'Cream cake with red hearts for a 3rd anniversary'],

  // Cupcakes
  [19, 'pastel-rose-cupcakes', 'Pastel rose cupcakes', C, 'Box of pink, yellow and peach rose cupcakes'],
  [11, 'green-white-rose-cupcakes', 'Green and white rose cupcakes', C, 'Box of twelve green and white rose cupcakes'],
  [53, 'yellow-rose-cupcakes-bulk-order', 'Yellow rose cupcakes (bulk order)', C, 'Rows of yellow and white rose cupcakes for a large event'],
  [8, 'green-birthday-cake-and-cupcakes', 'Green cake and cupcake set', C, 'Green birthday cake with a box of twelve green and white cupcakes'],
  [55, 'cupcake-gift-box', 'Cupcake gift box', C, 'Single yellow cupcake in a clear gift box with a gold ribbon and a tag'],

  // Custom design
  [31, 'makeup-theme-custom-cake', 'Makeup theme cake', D, 'Pink cake decorated with lipstick, nail polish, brushes and an eyeshadow palette'],
  [17, 'teddy-bear-first-birthday-custom-cake', 'Teddy bear first birthday cake', D, 'Green first birthday cake with a teddy bear, a rainbow and a gold number 1'],
  [45, 'unicorn-custom-cake', 'Unicorn cake', D, 'Teal cake with a unicorn, butterflies and a gold number 4'],
  [54, 'tuxedo-custom-cake', 'Tuxedo cake', D, 'Teal cake decorated as a black tuxedo with a bow tie and a top hat'],
  [38, 'gym-theme-custom-cake', 'Gym theme cake', D, 'Yellow and black cake with dumbbell, kettlebell and bodybuilder toppers'],
  [10, 'chef-theme-custom-cake', 'Chef theme cake', D, 'Black and cream cake with a chef hat and kitchen tools topper'],
  [15, 'cartoon-drip-custom-cake', 'Cartoon drip cake', D, 'Pink drip cake drawn in cartoon style with a candle and cherries'],
  [22, 'couple-portrait-custom-cake', 'Couple portrait cake', D, 'White cake with a hand-drawn couple portrait and a green leaf border'],
  [32, 'alphabet-blocks-custom-cake', 'Alphabet blocks cake', D, 'Cake with colourful alphabet blocks and coloured pencils around the side'],
  [49, 'best-dad-custom-cake', 'Best Dad in the World cake', D, 'Cream and orange cake with Best Dad in the World lettering and a family silhouette'],
  [51, 'vintage-heart-custom-cake', 'Vintage heart cake', D, 'Orange heart-shaped cake with black piping and black bows'],
  [30, 'heart-and-roses-custom-cake', 'Heart and roses cake', D, 'Square cake with a red heart, white roses and a calendar for a birthday wish'],
];

export const cakes: Cake[] = rows.map(([n, slug, name, category, alt]) => ({
  slug,
  name,
  category,
  file: `${slug}.jpeg`,
  alt,
  source: `cake-${String(n).padStart(2, '0')}.jpeg`,
}));

export function categoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function cakesIn(category: CategorySlug): Cake[] {
  return cakes.filter((c) => c.category === category);
}
