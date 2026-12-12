import { describe, expect, it } from 'vitest';
import { cakes } from '../../src/data/cakes';
import { cakeMatches, filtersQuery, infoLine, parseFilters, resultLine, sizesText, valueOf, type Filters } from '../../src/lib/cake-filter';
import { cakeFlavourMessage, cakeMessage } from '../../src/lib/whatsapp';

const allowed = {
  cat: ['birthday-cakes', 'plain-cakes'],
  flavour: ['butter', 'chocolate-ganache'],
  icing: ['buttercream', 'light-icing'],
};
const none: Filters = { cat: '', flavour: '', icing: '' };

describe('parseFilters / filtersQuery (state in the URL)', () => {
  it('reads cat, flavour and icing from the query', () => {
    expect(parseFilters('?cat=plain-cakes&flavour=chocolate-ganache&icing=light-icing', allowed)).toEqual({
      cat: 'plain-cakes',
      flavour: 'chocolate-ganache',
      icing: 'light-icing',
    });
  });

  it('ignores unknown values and a missing query', () => {
    expect(parseFilters('', allowed)).toEqual(none);
    expect(parseFilters('?cat=bento&flavour=<script>&icing=', allowed)).toEqual(none);
  });

  it('round-trips, and is empty when nothing is picked', () => {
    const f = { cat: 'birthday-cakes', flavour: 'butter', icing: '' };
    expect(filtersQuery(f)).toBe('?cat=birthday-cakes&flavour=butter');
    expect(parseFilters(filtersQuery(f), allowed)).toEqual(f);
    expect(filtersQuery(none)).toBe('');
  });

  it('makes a URL value from a name', () => {
    expect(valueOf('Chocolate ganache')).toBe('chocolate-ganache');
    expect(valueOf('Light icing')).toBe('light-icing');
  });
});

describe('cakeMatches', () => {
  const design = { category: 'birthday-cakes', icing: 'Buttercream' };
  const plainButter = { category: 'plain-cakes', icing: 'Light icing', flavour: 'Butter' };
  const plainRibbon = { category: 'plain-cakes', icing: 'Light icing', flavour: 'Ribbon' };

  it('shows everything with no filter', () => {
    for (const c of [design, plainButter, plainRibbon]) expect(cakeMatches(c, none)).toBe(true);
  });

  it('category and icing filter every cake', () => {
    expect(cakeMatches(design, { ...none, cat: 'plain-cakes' })).toBe(false);
    expect(cakeMatches(plainButter, { ...none, cat: 'plain-cakes' })).toBe(true);
    expect(cakeMatches(design, { ...none, icing: 'light-icing' })).toBe(false);
    expect(cakeMatches(plainButter, { ...none, icing: 'light-icing' })).toBe(true);
  });

  it('flavour filters only plain cakes; a design can be made in any flavour', () => {
    const f = { ...none, flavour: 'butter' };
    expect(cakeMatches(design, f)).toBe(true);
    expect(cakeMatches(plainButter, f)).toBe(true);
    expect(cakeMatches(plainRibbon, f)).toBe(false);
  });
});

describe('infoLine and sizes', () => {
  it('lists sizes the DESIGN.md way', () => {
    expect(sizesText('cake')).toBe('500g, 750g, 1kg, 1.5kg or bigger');
    expect(sizesText('cupcakes')).toBe('Single, box of 12 or box of 24');
    expect(sizesText('bento')).toBe('250g');
  });

  it('says "Any flavour" until a flavour is picked, then names it', () => {
    const design = { category: 'birthday-cakes', icing: 'Buttercream' };
    expect(infoLine(design)).toBe('Buttercream · Any flavour · 500g, 750g, 1kg, 1.5kg or bigger');
    expect(infoLine(design, 'Chocolate')).toBe('Buttercream · Chocolate · 500g, 750g, 1kg, 1.5kg or bigger');
  });

  it('a plain cake keeps its own flavour whatever is picked', () => {
    const plain = { category: 'plain-cakes', icing: 'Light icing', flavour: 'Ribbon' };
    expect(infoLine(plain)).toBe('Light icing · Ribbon · 500g, 750g, 1kg, 1.5kg or bigger');
    expect(infoLine(plain, 'Butter')).toBe(infoLine(plain));
  });

  it('every real cake has an info line', () => {
    for (const c of cakes) expect(infoLine(c).split(' · ')).toHaveLength(3);
  });
});

describe('resultLine and message', () => {
  it('counts the cakes, with the flavour note when one is picked', () => {
    expect(resultLine(12, '')).toBe('Showing 12 cakes.');
    expect(resultLine(1, '')).toBe('Showing 1 cake.');
    expect(resultLine(12, 'Butter')).toBe('Showing 12 cakes. Every design can be made in butter.');
    expect(resultLine(0, '')).toBe('No cakes match these filters.');
  });

  it('the flavour goes in brackets after the cake name', () => {
    expect(cakeFlavourMessage('Unicorn cake', 'Chocolate ganache')).toBe(`${cakeMessage('Unicorn cake')} (chocolate ganache)`);
  });
});
