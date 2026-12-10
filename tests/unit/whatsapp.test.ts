import { describe, expect, it } from 'vitest';
import {
  CTA_LABEL,
  cakeMessage,
  categoryMessage,
  generalMessage,
  whatsappLink,
} from '../../src/lib/whatsapp';

describe('whatsappLink', () => {
  it('builds a wa.me link with an encoded message', () => {
    expect(whatsappLink('94771234567', 'Hi & hello?')).toBe(
      'https://wa.me/94771234567?text=Hi%20%26%20hello%3F',
    );
  });

  it('rejects numbers that are not digits only', () => {
    expect(() => whatsappLink('+94 77 123 4567', 'Hi')).toThrow();
    expect(() => whatsappLink('077-1234567', 'Hi')).toThrow();
    expect(() => whatsappLink('', 'Hi')).toThrow();
  });
});

describe('messages', () => {
  it('names the cake', () => {
    expect(cakeMessage('Two-tier rose cake')).toBe(
      "Hi Mi Cakes, I'd like to order / ask the price of: Two-tier rose cake",
    );
  });

  it('names the category', () => {
    expect(categoryMessage('birthday cake')).toBe(
      "Hi Mi Cakes, I'd like to order / ask the price of a birthday cake",
    );
    expect(categoryMessage('cupcake order')).toBe(
      "Hi Mi Cakes, I'd like to order / ask the price of a cupcake order",
    );
  });

  it('has a general message', () => {
    expect(generalMessage()).toBe("Hi Mi Cakes, I'd like to order a cake.");
  });

  it('uses the fixed CTA label', () => {
    expect(CTA_LABEL).toBe('Order / Ask price on WhatsApp');
  });
});
