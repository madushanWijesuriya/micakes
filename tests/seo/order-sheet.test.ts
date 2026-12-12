/** T16: order sheet markup on the built site (behaviour is in tests/e2e/order-sheet.spec.ts). */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { SHOWN_CATEGORIES, cakes } from '../../src/data/cakes';
import { FLAVOURS, OCCASIONS, orderKindFor, sizesFor } from '../../src/data/menu';
import { cakeMessage, ctaName, plainCakeMessage } from '../../src/lib/whatsapp';

const DIST = join(process.cwd(), 'dist');
const load = (path: string) => parse(readFileSync(join(DIST, path, 'index.html'), 'utf8'));
const waText = (href: string) => new URL(href).searchParams.get('text') ?? '';

describe.each(['/', ...SHOWN_CATEGORIES.map((c) => `/cakes/${c.slug}/`)])('%s cake cards', (path) => {
  const root = load(path);

  it('open the order sheet, and stay a wa.me link naming the cake without JS', () => {
    const cards = root.querySelectorAll('[data-cake]');
    expect(cards.length).toBeGreaterThan(0);
    for (const card of cards) {
      const a = card.querySelector('a[data-order-sheet="cake"]');
      const name = a?.getAttribute('data-order-name') ?? '';
      expect(name, card.getAttribute('data-cake') ?? '').toBeTruthy();
      expect(a?.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
      const flavour = a?.getAttribute('data-order-flavour');
      expect(waText(a!.getAttribute('href')!)).toBe(flavour ? plainCakeMessage(flavour) : cakeMessage(name));
    }
  });

  it('keep the visible label but name the cake in the accessible name (T28)', () => {
    for (const card of root.querySelectorAll('[data-cake]')) {
      const a = card.querySelector('a[data-order-sheet="cake"]')!;
      expect(a.textContent.trim()).toBe('Order / Ask price on WhatsApp');
      expect(a.getAttribute('aria-label'), card.getAttribute('data-cake') ?? '').toBe(ctaName(a.getAttribute('data-order-name')!));
    }
  });

  it('give cupcakes and plain cakes their own kind of order', () => {
    for (const card of root.querySelectorAll('[data-cake]')) {
      const cake = cakes.find((c) => c.slug === card.getAttribute('data-cake'))!;
      expect(card.querySelector('a[data-order-sheet]')?.getAttribute('data-order-kind')).toBe(orderKindFor(cake.category));
    }
  });
});

describe('order sheet dialog', () => {
  const root = load('/cakes/');
  const dialog = root.querySelector('dialog[data-order-dialog]')!;

  it('is one modal dialog labelled by its title', () => {
    expect(root.querySelectorAll('dialog[data-order-dialog]')).toHaveLength(1);
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(root.querySelector(`#${dialog.getAttribute('aria-labelledby')}`)).not.toBeNull();
  });

  it('has a label on every field', () => {
    const fields = dialog.querySelectorAll('input, textarea');
    expect(fields.length).toBe(4);
    for (const f of fields) {
      expect(dialog.querySelector(`label[for="${f.id}"]`), f.id).not.toBeNull();
    }
    for (const group of dialog.querySelectorAll('[role="group"]')) {
      expect(dialog.querySelector(`#${group.getAttribute('aria-labelledby')}`)?.textContent.trim()).toBeTruthy();
    }
  });

  it('offers the PRD flavours, the DESIGN sizes and occasions', () => {
    const values = (chip: string) =>
      dialog.querySelectorAll(`[data-chip="${chip}"]`).map((b) => b.getAttribute('data-value'));
    expect(values('flavour')).toEqual([...FLAVOURS]);
    expect(values('size')).toEqual([...sizesFor('cake'), ...sizesFor('cupcakes'), ...sizesFor('bento')]);
    expect(values('occasion')).toEqual([...OCCASIONS]);
    expect(values('fulfilment')).toEqual(['delivery', 'pickup']);
  });

  it('caps the message on the cake at 40 and the idea at 300 characters', () => {
    expect(dialog.querySelector('#order-cake-message')?.getAttribute('maxlength')).toBe('40');
    expect(dialog.querySelector('#order-idea')?.getAttribute('maxlength')).toBe('300');
  });

  it('shows the 4-day hint', () => {
    expect(dialog.textContent).toContain('Please order at least 4 days ahead');
  });

  it('puts the "only the cake" note right under the title, before any field (T28)', () => {
    const note = 'Only the cake is needed. We will ask about anything you leave out.';
    const text = dialog.textContent.replace(/\s+/g, ' ');
    expect(text.split(note)).toHaveLength(2); // once, not repeated at the bottom
    expect(text.indexOf(note)).toBeGreaterThan(text.indexOf('Order a cake'));
    expect(text.indexOf(note)).toBeLessThan(text.indexOf('Flavour'));
    expect(text.indexOf(note)).toBeLessThan(text.indexOf('Your idea'));
  });

  it('asks for the date and the cake message in plain words (T28)', () => {
    expect(dialog.querySelector('label[for="order-date"]')?.textContent.trim()).toBe('When do you need your cake?');
    expect(dialog.querySelector('label[for="order-cake-message"]')?.textContent.trim()).toBe('What should we write on the cake?');
  });

  it('says the order is confirmed on WhatsApp, next to a sticky send button (T28)', () => {
    const send = dialog.querySelector('[data-order-send]')!;
    const footer = send.closest('[data-order-footer]')!;
    expect(footer).not.toBeNull();
    expect(footer.textContent).toContain('Your order is confirmed on WhatsApp.');
    const classes = footer.getAttribute('class')?.split(/\s+/) ?? [];
    expect(classes).toContain('sticky');
    expect(classes).toContain('bottom-0');
    // The footer is a direct child of the dialog, so it sticks to the scrolling sheet itself.
    expect(footer.parentNode).toBe(dialog);
  });

  it('has no form that could post the answers anywhere', () => {
    expect(dialog.querySelectorAll('form')).toHaveLength(0);
  });
});

describe('/cakes/ custom cake panel', () => {
  const root = load('/cakes/');

  it('comes after the cake grid, with a compact link to it near the top (T28)', () => {
    const main = root.querySelector('main')!;
    const html = main.innerHTML;
    const panel = main.querySelector('#custom-cake')!;
    expect(panel).not.toBeNull();
    expect(html.indexOf('id="custom-cake"')).toBeGreaterThan(html.lastIndexOf('data-filter-card'));
    const link = main.querySelector('a[data-order-sheet="custom"]')!;
    expect(link.textContent.trim()).toBe('Plan a custom cake');
    expect(link.getAttribute('href')).toBe('#custom-cake');
    expect(html.indexOf('data-order-sheet="custom"')).toBeLessThan(html.indexOf('data-cake-filters'));
  });

  it('has "Plan a custom cake" opening the sheet in custom mode', () => {
    const button = root.querySelector('#custom-cake button[data-order-sheet="custom"]');
    expect(button?.textContent.trim()).toBe('Plan a custom cake');
    expect(root.querySelector('main')?.textContent).toContain("Can't find it? Tell us your idea");
  });
});
