import { describe, expect, it } from 'vitest';
import { imageGallerySchema, reviewSchemas } from '../../src/lib/schema';

describe('imageGallerySchema', () => {
  const site = new URL('https://example.com/');
  const schema = imageGallerySchema({
    name: 'Cake gallery',
    path: '/gallery/',
    site,
    images: [{ src: '/_astro/a.webp', name: 'Crown cake', caption: 'Cream cake with a crown' }],
  });

  it('builds an ImageGallery with absolute image URLs', () => {
    expect(schema).toEqual({
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: 'Cake gallery',
      url: 'https://example.com/gallery/',
      image: [
        {
          '@type': 'ImageObject',
          contentUrl: 'https://example.com/_astro/a.webp',
          name: 'Crown cake',
          caption: 'Cream cake with a crown',
        },
      ],
    });
  });
});

describe('reviewSchemas', () => {
  const sampleReview = { sample: true, name: 'Sample customer', text: 'Ordering on WhatsApp was easy.' };
  const site = new URL('https://example.com/');
  const realReview = { sample: false, name: 'Nadeesha, Nugegoda', text: 'Lovely cake.' };

  it('emits nothing for sample reviews', () => {
    expect(reviewSchemas([sampleReview, sampleReview], site)).toEqual([]);
  });

  it('emits a Review for each real review only, with no rating', () => {
    const out = reviewSchemas([sampleReview, realReview], site) as Record<string, unknown>[];
    expect(out).toHaveLength(1);
    expect(out[0]).toMatchObject({ '@type': 'Review', itemReviewed: { '@id': 'https://example.com/#bakery' }, reviewBody: 'Lovely cake.', author: { '@type': 'Person', name: 'Nadeesha, Nugegoda' } });
    expect(JSON.stringify(out)).not.toContain('reviewRating');
  });
});
