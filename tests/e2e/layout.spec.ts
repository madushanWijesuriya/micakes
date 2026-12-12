import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

for (const path of ['/', '/cakes/', '/flavours/', '/gallery/', '/contact/']) {
  test(`no sideways scroll at 390px on ${path}`, async ({ page }) => {
    await page.goto(path);
    const { scroll, inner } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, inner: window.innerWidth }));
    expect(scroll).toBeLessThanOrEqual(inner);
  });
}

// A card or tile must never render an empty photo: scroll every image into view, then each one has real pixels.
for (const path of ['/cakes/', '/gallery/', '/flavours/', '/']) {
  test(`every photo on ${path} loads`, async ({ page }) => {
    await page.goto(path);
    const imgs = page.locator('main img');
    const count = await imgs.count();
    for (let i = 0; i < count; i++) await imgs.nth(i).scrollIntoViewIfNeeded();
    for (let i = 0; i < count; i++) {
      await expect.poll(() => imgs.nth(i).evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), { message: `img ${i}` }).toBe(true);
    }
  });
}

test('every /cakes/ card has a photo tile with an image or the "coming" text', async ({ page }) => {
  await page.goto('/cakes/');
  const tiles = page.locator('[data-filter-card] [data-tile]');
  const n = await tiles.count();
  for (let i = 0; i < n; i++) {
    const tile = tiles.nth(i);
    const kind = await tile.getAttribute('data-tile');
    if (kind === 'coming') await expect(tile).toContainText('Slice photo coming');
    else await expect(tile.locator('img')).toHaveCount(1);
  }
});

test('the open Filters button stays lavender and the Ingredients chevron rotates about its centre', async ({ page }) => {
  await page.goto('/cakes/');
  const toggle = page.getByRole('button', { name: /^Filters/ });
  await toggle.click();
  const bg = await toggle.evaluate((el) => getComputedStyle(el).backgroundColor);
  const lavender = await page.evaluate(() => {
    const d = document.createElement('div');
    d.className = 'bg-lavender';
    document.body.append(d);
    const c = getComputedStyle(d).backgroundColor;
    d.remove();
    return c;
  });
  expect(bg).toBe(lavender);

  const card = page.locator('[data-filter-card]:visible').first();
  const summary = card.locator('summary');
  const svg = card.locator('summary svg');
  const offset = async () => {
    const [s, v] = [await summary.boundingBox(), await svg.boundingBox()];
    return { x: v!.x - s!.x, y: v!.y - s!.y };
  };
  const before = await offset();
  await summary.click();
  await expect(svg).toHaveCSS('rotate', '180deg');
  await page.waitForTimeout(500);
  const after = await offset();
  expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(1);
  expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(1);
});

test('a single-size cake shows its size without a plus', async ({ page }) => {
  await page.goto('/cakes/');
  const info = await page.locator('[data-cake="cupcake-gift-box"] [data-info]').textContent();
  expect(info).toContain('Single');
  expect(info).not.toContain('+');
});

test('on /flavours/ the "Also sold" line has a gap above the WhatsApp button', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/flavours/');
  const line = page.locator('p:text-is("Also sold as a normal cake")').first();
  const btn = line.locator('xpath=following-sibling::*[@data-order-sheet][1]');
  const a = (await line.boundingBox())!;
  const b = (await btn.boundingBox())!;
  expect(b.y - (a.y + a.height)).toBeGreaterThanOrEqual(10);
});

for (const width of [390, 1280]) {
  test(`home reviews fit and stay readable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const bubbles = page.locator('[data-reviews] li');
    await expect(bubbles).toHaveCount(3);
    const boxes = await bubbles.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()));
    for (const b of boxes) {
      expect(b.left).toBeGreaterThanOrEqual(0);
      expect(b.right).toBeLessThanOrEqual(width);
    }
    if (width === 390) expect(new Set(boxes.map((b) => Math.round(b.left))).size).toBe(1);
    else expect(new Set(boxes.map((b) => Math.round(b.top))).size).toBe(1);
  });
}

test('footer logo loads eagerly and home review bubbles in a row are equal height', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const logo = page.locator('footer img').first();
  await expect(logo).toHaveAttribute('loading', 'eager');
  await expect.poll(() => logo.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  const heights = await page.locator('[data-reviews] li > p:first-child').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
  expect(new Set(heights).size).toBe(1);
});
