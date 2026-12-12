/**
 * Cake catalogue v2 (T13): the 7 PRD v2 categories, the icing of every cake, its edited cutout when there is one
 * and its real photo. Photos come from the owner's order photos (assets/raw/photos/, and four from the owner's
 * "Raw photos" folder), copied to src/assets/cakes/ under keyword file names (SEO #3). No price fields, ever.
 *
 * Left out on purpose: cake-21, 28, 50, 57, 58, 59, 60 (near-duplicates of photos used here),
 * cake-48 (cigarette theme) and cake-61 (blurry overhead shot).
 */
import { FLAVOURS, type Flavour, type Icing } from './menu';

/** Shared closing line for category intros (PRD: made to order in Nugegoda, delivered across Colombo District). */
const ORDER_LINE = 'Made to order in Nugegoda and delivered across Colombo District. Message us on WhatsApp for the price.';

/** PRD "Cake categories" v2, in filter order. `label` is the singular WhatsApp label. */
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
    slug: 'kids-cakes',
    name: 'Kids Cakes',
    keyword: 'kids birthday cake',
    label: 'kids cake',
    title: 'Kids Birthday Cakes in Nugegoda & Colombo | Mi Cakes',
    h1: 'Kids birthday cake, made for their big day',
    description: 'Kids birthday cake by Mi Cakes, Nugegoda: teddy bears, unicorns, alphabet blocks and first birthday cakes. Delivered across Colombo District.',
    intro: `Teddy bears, unicorns and alphabet blocks for first birthdays and every one after. ${ORDER_LINE}`,
  },
  {
    slug: 'theme-cakes',
    name: 'Theme Cakes',
    keyword: 'custom design cake',
    label: 'theme cake',
    title: 'Theme & Custom Design Cakes in Nugegoda | Mi Cakes',
    h1: 'Theme cakes: a custom design cake for any hobby',
    description: 'Custom design cake by Mi Cakes, Nugegoda: makeup, gym, chef, tuxedo and Best Dad theme cakes. Send your idea on WhatsApp. Colombo District delivery.',
    intro: `Makeup kits, gym weights, chef hats and tuxedos: tell us the hobby or the job and we bring it to life. ${ORDER_LINE}`,
  },
  {
    slug: 'anniversary-cakes',
    name: 'Love & Anniversary Cakes',
    keyword: 'anniversary cake',
    label: 'anniversary or homecoming cake',
    title: 'Anniversary Cake, Wedding & Homecoming Cakes | Mi Cakes',
    h1: 'Anniversary cake, wedding and homecoming cakes',
    description: 'Anniversary cake, engagement, wedding cake and homecoming cake designs by Mi Cakes, Nugegoda: roses, ring toppers and tiers. Colombo District delivery.',
    intro: `Two-tier roses for a homecoming, ring toppers for an engagement and cakes for every anniversary. ${ORDER_LINE}`,
  },
  {
    slug: 'bento-cakes',
    name: 'Bento Cakes',
    keyword: 'bento cake',
    label: 'bento cake',
    title: 'Bento Cakes in Nugegoda & Colombo | Mi Cakes',
    h1: 'Bento cake, a small cake for one or two',
    description: 'Bento cake by Mi Cakes, Nugegoda: a 250g cake in a box, with your design and message. Delivered across Colombo District. Ask the price on WhatsApp.',
    intro: `A 250g cake in its own box, with your design and message on top. ${ORDER_LINE}`,
  },
  {
    slug: 'cupcakes',
    name: 'Cupcakes & Eclairs',
    keyword: 'cup cakes',
    label: 'cupcake order',
    title: 'Cup Cakes & Wedding Cup Cakes in Nugegoda | Mi Cakes',
    h1: 'Cup cakes and wedding cup cakes',
    description: 'Cup cakes and wedding cup cakes by Mi Cakes, Nugegoda: rose cupcake boxes of 12 or 24, gift boxes and bulk orders for events across Colombo District.',
    intro: `Rose cupcake boxes of 12 or 24, single gift boxes and bulk orders for weddings and events. ${ORDER_LINE}`,
  },
  {
    slug: 'plain-cakes',
    name: 'Plain Cakes',
    keyword: 'butter cake',
    label: 'plain cake',
    title: 'Plain Butter Cake, Ribbon Cake & More, Nugegoda | Mi Cakes',
    h1: 'Plain butter cake, ribbon cake and more',
    description: 'Plain butter cake, ribbon cake, chocolate, sponge and fresh fruit cakes by Mi Cakes, Nugegoda. No decoration, delivered across Colombo District.',
    intro: `Every flavour we bake, without the decoration: for tea time, the office or a small get-together. ${ORDER_LINE}`,
  },
] as const;

export type Category = (typeof CATEGORIES)[number];
export type CategorySlug = Category['slug'];

export const CAKES_INDEX = {
  title: 'Cakes in Sri Lanka, made in Nugegoda | Mi Cakes',
  h1: 'Cakes in Sri Lanka, made in Nugegoda',
  description: 'Birthday, kids, theme and anniversary cakes, cup cakes and plain cakes by Mi Cakes, Nugegoda, delivered across Colombo District. Ask the price on WhatsApp.',
  intro: 'Filter by kind, flavour or icing to see cakes we have made. Every cake is made to order, so any design can be changed for you.',
};

export interface Cake {
  slug: string;
  name: string;
  category: CategorySlug;
  icing: Icing;
  /** Plain cakes only: the flavour it is sold as. */
  flavour?: Flavour;
  /** Real photo in src/assets/cakes/. Only a plain cake may still wait for its photo (null). */
  photo: string | null;
  /** Edited cutout in src/assets/cutouts/ (`npm run photos`), without `.webp`. */
  cutout?: string;
  alt: string;
  /** Original photo, for tracing back: `cake-NN.jpeg` in assets/raw/photos/, or the owner's "Raw photos" folder. */
  source?: string;
}

const BC: Icing = 'Buttercream';
const FO: Icing = 'Fondant';
const GA: Icing = 'Ganache';
const LI: Icing = 'Light icing';

/** [source, slug, name, icing, alt, cutout]. A number is cake-NN.jpeg; `true` = cutout named like the slug. */
type Row = [source: number | string, slug: string, name: string, icing: Icing, alt: string, cutout?: true | string];

const RAW = (file: string) => `Raw photos/${file}`;

const birthday: Row[] = [
  // Birthday
  [1, 'pink-butterfly-birthday-cake', 'Pink butterfly birthday cake', BC, 'Pink and white birthday cake with purple butterflies and a gold Happy Birthday topper', true],
  [RAW('28-green-gold-thirty-birthday-cake.jpg'), 'green-gold-thirty-birthday-cake', 'Green and gold Thirty Something cake', BC, 'Green buttercream birthday cake with gold pearls, a gold butterfly and Thirty Something lettering', true],
  [24, 'colourful-rose-birthday-cake', 'Colourful rose birthday cake', BC, 'Orange birthday cake topped with purple, pink and yellow piped roses', true],
  [26, 'chocolate-drip-birthday-cake', 'Chocolate drip birthday cake', BC, 'White birthday cake with a chocolate drip, chocolate pieces and a gold Happy Birthday topper', true],
  [27, 'crown-birthday-cake', 'Crown birthday cake', BC, 'Cream birthday cake with a silver crown topper'],
  [9, 'black-gold-butterfly-birthday-cake', 'Black and gold butterfly cake', BC, 'Black birthday cake with gold butterflies, gold pearls and Birthday Queen lettering', true],
  [6, 'purple-star-birthday-cake', 'Purple star birthday cake', BC, 'Lilac birthday cake with gold pearls and a cluster of gold star toppers', true],
  [3, 'teal-ombre-birthday-cake', 'Teal ombre birthday cake', BC, 'Tall cream and teal ombre birthday cake with a gold Happy Birthday topper'],
  [29, 'turquoise-gold-birthday-cake', 'Turquoise and gold birthday cake', BC, 'Turquoise birthday cake with gold balls and a gold Happy Birthday topper', true],
  [41, 'red-rose-my-love-birthday-cake', 'Red rose My Love cake', BC, 'White birthday cake with red roses, white hearts, a red bow and My Love lettering', true],
  [34, 'oreo-strawberry-chocolate-cake', 'Oreo strawberry chocolate cake', GA, 'Chocolate cake topped with Oreo biscuits and fresh strawberries', true],
  [2, 'square-chocolate-truffle-birthday-cake', 'Square chocolate truffle cake', GA, 'Square chocolate birthday cake topped with chocolate truffles and small white flowers', 'square-chocolate-birthday-cake'],
  [4, 'square-rose-birthday-cake', 'Square rose birthday cake', BC, 'Square birthday cake covered in pink and yellow piped roses with gold butterflies'],
  [5, 'pink-pearl-butterfly-birthday-cake', 'Pink butterfly and pearl cake', BC, 'Pink birthday cake with lilac butterflies and pearls on a named cake board', true],
  [7, 'pink-butterfly-candle-birthday-cake', 'Pink butterfly cake with gold candles', BC, 'Pink birthday cake with white and lilac butterflies, pearls and tall gold candles'],
  [14, 'square-cream-flower-birthday-cake', 'Square cream flower cake', BC, 'Square cream birthday cake with pink piped flowers and Happy Birthday writing'],
  [16, 'coral-pearl-birthday-cake', 'Coral pearl birthday cake', BC, 'Small coral pink birthday cake with white pearls and a piped border'],
  [20, 'gold-number-birthday-cake', 'Gold number birthday cake', BC, 'Cream and orange birthday cake with gold Happy Birthday lettering and a gold 23 topper', true],
  [23, 'orange-heart-birthday-cake', 'Orange heart birthday cake', BC, 'Tall orange birthday cake with pink hearts and Happy B Day lettering on the board'],
  [25, 'red-heart-birthday-cake', 'Red heart birthday cake', BC, 'Cream birthday cake with red hearts and gold pearls'],
  [33, 'square-pink-rose-wreath-cake', 'Square pink rose cake', BC, 'Large square cream cake with pink roses and a gold wreath topper'],
  [36, 'purple-flower-birthday-cake', 'Purple flower birthday cake', BC, 'Round cream birthday cake with purple roses, green leaves and gold lettering', true],
  [39, 'square-yellow-flower-birthday-cake', 'Square yellow flower cake', BC, 'Square birthday cake with yellow and white piped flowers and a pink butterfly'],
  [40, 'pink-floral-birthday-cake', 'Pink floral birthday cake', BC, 'White birthday cake covered in small pink and red piped flowers', true],
  [42, 'chocolate-buttercream-birthday-cake', 'Chocolate buttercream cake', BC, 'Chocolate buttercream cake with gold lettering and chocolate chips'],
  [43, 'pastel-rose-birthday-cake', 'Pastel rose birthday cake', BC, 'Pink birthday cake topped with lilac and yellow piped roses'],
  [44, 'square-chocolate-flake-birthday-cake', 'Square chocolate flake cake', BC, 'Square chocolate flake cake with cream flowers and a gold Happy Birthday topper'],
  [46, 'yellow-bow-birthday-cake', 'Yellow bow birthday cake', BC, 'Yellow birthday cake with black bows, small black hearts and 30 lettering'],
  [47, 'purple-black-rose-birthday-cake', 'Purple and black rose cake', BC, 'Square black cake with purple and black roses, butterflies and birthday lettering'],
  [52, 'blue-white-birthday-cake', 'Blue and white birthday cake', BC, 'White birthday cake with blue piped flowers and gold lettering', true],
  [51, 'vintage-heart-custom-cake', 'Vintage heart cake', BC, 'Orange heart-shaped cake with black piping and black bows'],
  [30, 'heart-and-roses-custom-cake', 'Heart and roses cake', BC, 'Square cake with a red heart, white roses and a calendar for a birthday wish'],
];

const kids: Row[] = [
  // Kids
  [17, 'teddy-bear-first-birthday-custom-cake', 'Teddy bear first birthday cake', BC, 'Green first birthday cake with a teddy bear, a rainbow and a gold number 1', true],
  [45, 'unicorn-custom-cake', 'Unicorn cake', BC, 'Teal cake with a unicorn, butterflies and a gold number 4', true],
  [32, 'alphabet-blocks-custom-cake', 'Alphabet blocks cake', BC, 'Cake with colourful alphabet blocks and coloured pencils around the side', true],
];

const theme: Row[] = [
  // Theme (hobby and job themes)
  [31, 'makeup-theme-custom-cake', 'Makeup theme cake', FO, 'Pink cake decorated with lipstick, nail polish, brushes and an eyeshadow palette'],
  [54, 'tuxedo-custom-cake', 'Tuxedo cake', BC, 'Teal cake decorated as a black tuxedo with a bow tie and a top hat', true],
  [38, 'gym-theme-custom-cake', 'Gym theme cake', BC, 'Yellow and black cake with dumbbell, kettlebell and bodybuilder toppers', true],
  [10, 'chef-theme-custom-cake', 'Chef theme cake', BC, 'Black and cream cake with a chef hat and kitchen tools topper', true],
  [15, 'cartoon-drip-custom-cake', 'Cartoon drip cake', BC, 'Pink drip cake drawn in cartoon style with a candle and cherries', true],
  [49, 'best-dad-custom-cake', 'Best Dad in the World cake', BC, 'Cream and orange cake with Best Dad in the World lettering and a family silhouette'],
  [RAW('34-black-white-best-dad-birthday-cake.jpg'), 'black-white-best-dad-birthday-cake', 'Best Husband Best Dad cake', BC, 'Cream and black birthday cake with black spheres, a Happy Birthday topper and Best Husband Best Dad on the board', true],
];

const love: Row[] = [
  // Love & anniversary (anniversary, engagement and homecoming)
  [12, 'two-tier-rose-homecoming-cake', 'Two-tier rose homecoming cake', BC, 'Two-tier white homecoming cake with red and white roses'],
  [18, 'ring-topper-wedding-cake', 'Ring topper wedding cake', BC, 'White cake with gold initials and a gold double ring topper', true],
  [56, 'mr-and-mrs-to-be-wedding-cake', 'Mr & Mrs to be cake', BC, 'Cream cake with silver pearls and Mr & Mrs to be lettering'],
  [37, 'peach-rose-anniversary-cake', 'Peach rose anniversary cake', BC, 'Cream cake topped with peach roses and Happy Anniversary lettering'],
  [35, 'silhouette-25th-anniversary-cake', '25th anniversary cake', BC, 'Black and white striped cake with red roses and a 25 silhouette topper'],
  [13, 'red-heart-anniversary-cake', 'Red heart anniversary cake', BC, 'Cream cake with red hearts for a 3rd anniversary'],
  [22, 'couple-portrait-custom-cake', 'Couple portrait cake', BC, 'White cake with a hand-drawn couple portrait and a green leaf border'],
];

const cupcakes: Row[] = [
  // Cupcakes & eclairs
  [19, 'pastel-rose-cupcakes', 'Pastel rose cupcakes', BC, 'Box of pink, yellow and peach rose cupcakes'],
  [RAW('IMG_7656.JPG.jpeg'), 'yellow-rose-cupcake-box-of-12', 'Yellow rose cupcakes, box of 12', BC, 'Box of twelve yellow and cream rose cupcakes', true],
  [11, 'green-white-rose-cupcakes', 'Green and white rose cupcakes', BC, 'Box of twelve green and white rose cupcakes'],
  [53, 'yellow-rose-cupcakes-bulk-order', 'Yellow rose cupcakes (bulk order)', BC, 'Rows of yellow and white rose cupcakes for a large event'],
  [8, 'green-birthday-cake-and-cupcakes', 'Green cake and cupcake set', BC, 'Green birthday cake with a box of twelve green and white cupcakes'],
  [55, 'cupcake-gift-box', 'Cupcake gift box', BC, 'Single yellow cupcake in a clear gift box with a gold ribbon and a tag', 'wedding-favour-cupcake-gift-box'],
];

function fromRows(category: CategorySlug, list: Row[]): Cake[] {
  return list.map(([source, slug, name, icing, alt, cutout]) => ({
    slug,
    name,
    category,
    icing,
    photo: `${slug}.jpeg`,
    ...(cutout ? { cutout: cutout === true ? slug : cutout } : {}),
    alt,
    source: typeof source === 'number' ? `cake-${String(source).padStart(2, '0')}.jpeg` : source,
  }));
}

/**
 * Plain cakes: one per flavour, no decoration (PRD). Their card shows the slice photo; until the owner has one,
 * the card shows the DESIGN.md "Slice photo coming" tile. Icing is Light icing unless the flavour is the coating.
 */
const PLAIN: Record<Flavour, Omit<Cake, 'slug' | 'name' | 'category' | 'flavour'>> = {
  Chocolate: { icing: LI, photo: null, alt: 'Slice of plain chocolate cake showing its layers' },
  Butter: { icing: LI, photo: null, alt: 'Slice of plain butter cake showing its layers' },
  'Chocolate ganache': {
    icing: GA,
    photo: 'plain-chocolate-ganache-cake.jpeg',
    cutout: 'chocolate-ganache-cake',
    alt: 'Square chocolate cake with a glossy chocolate ganache top and a piped chocolate border',
    source: RAW('30-chocolate-ganache-cake.jpg'),
  },
  Ribbon: { icing: LI, photo: null, alt: 'Slice of plain ribbon cake showing its coloured layers' },
  Sponge: { icing: LI, photo: null, alt: 'Slice of plain sponge cake showing its layers' },
  'Fresh fruit': { icing: LI, photo: null, alt: 'Slice of plain fresh fruit cake with pineapple' },
};

const plain: Cake[] = FLAVOURS.map((flavour) => ({
  slug: `plain-${flavour.toLowerCase().replace(/ /g, '-')}-cake`,
  name: `Plain ${flavour.toLowerCase()} cake`,
  category: 'plain-cakes',
  flavour,
  ...PLAIN[flavour],
}));

// Order within a category = display order.
export const cakes: Cake[] = [
  ...fromRows('birthday-cakes', birthday),
  ...fromRows('kids-cakes', kids),
  ...fromRows('theme-cakes', theme),
  ...fromRows('anniversary-cakes', love),
  ...fromRows('cupcakes', cupcakes),
  ...plain,
];

export function categoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function cakesIn(category: CategorySlug): Cake[] {
  return cakes.filter((c) => c.category === category);
}

/** Categories with at least one cake. Only these get a page and a link (no empty pages); Bento waits for photos. */
export const SHOWN_CATEGORIES: Category[] = CATEGORIES.filter((c) => cakesIn(c.slug).length > 0);

export function plainCakeFor(flavour: Flavour): Cake | undefined {
  return cakes.find((c) => c.category === 'plain-cakes' && c.flavour === flavour);
}

/** First cake in a category with a photo, for its tile on /cakes/. */
export function coverOf(category: CategorySlug): Cake {
  const cake = cakesIn(category).find((c) => c.photo);
  if (!cake) throw new Error(`No photo in ${category}`);
  return cake;
}
