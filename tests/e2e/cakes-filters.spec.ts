import { expect, test, type Page } from '@playwright/test';
import { cakes } from '../../src/data/cakes';
import { cakeFlavourMessage, cakeMessage } from '../../src/lib/whatsapp';

const waText = (href: string | null) => new URL(href ?? '').searchParams.get('text');
const designs = cakes.filter((c) => !c.flavour);
/** Under 700px the filter groups sit behind a Filters button (T30); open them when it is there. */
async function openFilters(page: Page) {
  const toggle = page.getByRole('button', { name: /^Filters/ });
  if ((await toggle.isVisible()) && (await toggle.getAttribute('aria-expanded')) === 'false') await toggle.click();
}
const birthday = cakes.filter((c) => c.category === 'birthday-cakes');

test('filters by category and flavour, updates the message and keeps the state in the URL', async ({ page }) => {
  await page.goto('/cakes/');
  await openFilters(page);
  const cards = page.locator('[data-filter-card]:visible');
  const result = page.locator('[data-filter-result]');
  await expect(cards).toHaveCount(cakes.length);

  // Category.
  await page.getByRole('button', { name: 'Birthday Cakes', exact: true }).click();
  await expect(cards).toHaveCount(birthday.length);
  await expect(result).toHaveText(`Showing ${birthday.length} cakes.`);
  await expect(page.getByRole('button', { name: 'Birthday Cakes', exact: true })).toHaveAttribute('aria-pressed', 'true');
  expect(page.url()).toContain('?cat=birthday-cakes');

  // Flavour: the info line and the WhatsApp message change; the cards stay (a design can be made in any flavour).
  await page.getByRole('button', { name: 'Chocolate', exact: true }).click();
  await expect(cards).toHaveCount(birthday.length);
  await expect(result).toContainText('Every design can be made in chocolate.');
  const first = birthday[0];
  const card = page.locator(`[data-cake="${first.slug}"]`);
  await expect(card.locator('[data-info]')).toContainText('Chocolate');
  expect(waText(await card.locator('a[data-order-sheet]').getAttribute('href'))).toBe(cakeFlavourMessage(first.name, 'Chocolate'));

  // Picking it again clears it, and the message goes back.
  await page.getByRole('button', { name: 'Chocolate', exact: true }).click();
  expect(waText(await card.locator('a[data-order-sheet]').getAttribute('href'))).toBe(cakeMessage(first.name));

  // A link to the filtered view works.
  await page.goto('/cakes/?cat=birthday-cakes&flavour=chocolate');
  await openFilters(page);
  await expect(cards).toHaveCount(birthday.length);
  await expect(page.getByRole('button', { name: 'Chocolate', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('flavour hides only the plain cakes of other flavours, and a mismatch shows the empty state', async ({ page }) => {
  await page.goto('/cakes/?flavour=ribbon');
  await openFilters(page);
  const cards = page.locator('[data-filter-card]:visible');
  await expect(cards).toHaveCount(designs.length + 1);

  await page.getByRole('button', { name: 'Fondant topper', exact: true }).click();
  await page.getByRole('button', { name: 'Kids Cakes', exact: true }).click();
  await expect(cards).toHaveCount(0);
  await expect(page.locator('[data-filter-result]')).toHaveText('No cakes match these filters.');
  const empty = page.locator('[data-filter-empty]');
  await expect(empty).toBeVisible();
  await expect(empty.getByRole('link', { name: 'Order / Ask price on WhatsApp' })).toBeVisible();

  await empty.getByRole('button', { name: 'Clear filters' }).click();
  await expect(cards).toHaveCount(cakes.length);
  expect(new URL(page.url()).search).toBe('');
});

test('a category page filters only its own cards and keeps the state in the URL', async ({ page }) => {
  const mine = cakes.filter((c) => c.category === 'birthday-cakes');
  await page.goto('/cakes/birthday-cakes/');
  await openFilters(page);
  const cards = page.locator('[data-filter-card]:visible');
  await expect(cards).toHaveCount(mine.length);
  await expect(page.getByRole('button', { name: 'Birthday Cakes', exact: true })).toHaveCount(0);

  const icing = page.locator('[data-filter="icing"]').first();
  const name = (await icing.textContent())!.trim();
  await icing.click();
  const expected = mine.filter((c) => c.icing === name).length;
  await expect(cards).toHaveCount(expected);
  expect(new URL(page.url()).search).toBe(`?icing=${name.toLowerCase().replace(/ /g, '-')}`);

  await page.reload();
  await expect(cards).toHaveCount(expected);
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('the filters collapse behind a button that shows the count', async ({ page }) => {
    await page.goto('/cakes/');
    const toggle = page.getByRole('button', { name: /^Filters/ });
    const chocolate = page.getByRole('button', { name: 'Chocolate', exact: true });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(chocolate).toBeHidden();
    await expect(page.locator('[data-filter-result]')).toBeVisible();

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await chocolate.click();
    await expect(toggle).toHaveText(/Filters \(1\)/);

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(chocolate).toBeHidden();
    await expect(page.locator('[data-filter-result]')).toContainText('chocolate');

    await page.getByRole('button', { name: 'Clear all' }).click();
    await expect(toggle).toHaveText('Filters');
    await expect(toggle).toBeFocused();
  });

  test('a category page collapses too and keeps its category chips', async ({ page }) => {
    await page.goto('/cakes/birthday-cakes/');
    await expect(page.getByRole('button', { name: /^Filters/ })).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('[data-filter="icing"]').first()).toBeHidden();
    await expect(page.locator('[data-category-chips]')).toBeVisible();
  });
});

test('from 700px the filters stay open and there is no Filters button', async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto('/cakes/');
  await expect(page.getByRole('button', { name: /^Filters/ })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Chocolate', exact: true })).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the category chips are links and every cake is listed', async ({ page }) => {
    await page.goto('/cakes/');
    await expect(page.getByRole('navigation', { name: 'Cake categories' }).getByRole('link', { name: 'Birthday Cakes', exact: true })).toHaveAttribute('href', '/cakes/birthday-cakes/');
    await expect(page.getByRole('button', { name: 'Chocolate', exact: true })).toBeHidden();
    await expect(page.locator('[data-filter-card]')).toHaveCount(cakes.length);
  });
});

test('card Ingredients and WhatsApp buttons line up across a row on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/cakes/');
  const cards = page.locator('[data-filter-card]:visible');
  const top = async (i: number, sel: string) => (await cards.nth(i).locator(sel).first().boundingBox())!.y;
  expect(Math.abs((await top(0, 'summary')) - (await top(1, 'summary')))).toBeLessThanOrEqual(1);
  expect(Math.abs((await top(0, 'a[data-order-sheet]')) - (await top(1, 'a[data-order-sheet]')))).toBeLessThanOrEqual(1);
});
