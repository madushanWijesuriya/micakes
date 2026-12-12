/**
 * Ingredients (T05). SAMPLE content (sample mode, TASKS.md): plain, neutral lists per category and one general
 * allergen note, until the owner gives the real ones (docs/OWNER-QUESTIONS.md). Shown exactly as written here.
 * A cake can carry its own `ingredients` in cakes.ts, which wins over its category list. Never in JSON-LD.
 */
import type { CategorySlug } from './cakes';

/** One note for every cake (sample). */
export const ALLERGEN_NOTE = 'Contains egg, milk and wheat (gluten). Made in a kitchen that also uses nuts. Tell us about any allergy when you order.';

const CAKE = 'Wheat flour, butter, sugar, eggs, milk, vanilla, baking powder';
const BUTTERCREAM = `${CAKE}; icing sugar and food colouring for the icing`;

export const CATEGORY_INGREDIENTS: Record<CategorySlug, string> = {
  'birthday-cakes': BUTTERCREAM,
  'kids-cakes': BUTTERCREAM,
  'theme-cakes': BUTTERCREAM,
  'wedding-cakes': BUTTERCREAM,
  'anniversary-cakes': BUTTERCREAM,
  'bento-cakes': BUTTERCREAM,
  'slab-cakes': BUTTERCREAM,
  cupcakes: BUTTERCREAM,
  brownies: 'Dark chocolate, cocoa, butter, sugar, eggs, wheat flour, vanilla',
  cookies: 'Wheat flour, butter, sugar, eggs, chocolate chips, vanilla, baking powder',
  'normal-cakes': CAKE,
};

/** The ingredient list shown for a cake: its own, else its category's. */
export function ingredientsFor(cake: { category: CategorySlug; ingredients?: string }): string {
  return cake.ingredients ?? CATEGORY_INGREDIENTS[cake.category];
}
