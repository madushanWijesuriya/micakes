import { describe, expect, it } from 'vitest';
import { about } from '../../src/data/about';

describe('about (T07)', () => {
  it('has a short story, flagged as sample until the owner sends text', () => {
    expect(typeof about.sample).toBe('boolean');
    expect(about.story.length).toBeGreaterThan(0);
    const words = about.story.join(' ').split(/\s+/).length;
    expect(words).toBeLessThanOrEqual(120);
  });
});
