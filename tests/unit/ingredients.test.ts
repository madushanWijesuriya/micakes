import { describe, expect, it } from 'vitest';
import { CATEGORIES, cakes } from '../../src/data/cakes';
import { ALLERGEN_NOTE, CATEGORY_INGREDIENTS, ingredientsFor } from '../../src/data/ingredients';

describe('ingredients (T05)', () => {
  it('has a non-empty list for every category and an allergen note', () => {
    for (const c of CATEGORIES) expect(CATEGORY_INGREDIENTS[c.slug].trim().length, c.slug).toBeGreaterThan(0);
    expect(ALLERGEN_NOTE.length).toBeGreaterThan(0);
  });
  it("uses a cake's own list over its category's", () => {
    const cake = cakes[0];
    expect(ingredientsFor(cake)).toBe(CATEGORY_INGREDIENTS[cake.category]);
    expect(ingredientsFor({ ...cake, ingredients: 'Flour, eggs' })).toBe('Flour, eggs');
  });
  it('never mentions a price', () => {
    expect(JSON.stringify(CATEGORY_INGREDIENTS) + ALLERGEN_NOTE).not.toMatch(/rs\.?\s?\d|\$|price/i);
  });
});
