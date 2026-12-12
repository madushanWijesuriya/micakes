/** PWA basics (T26): manifest linked on every page, valid, icons exist. */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';

const DIST = join(process.cwd(), 'dist');
const walk = (d: string): string[] =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)],
  );
const pages = walk(DIST).filter((f) => f.endsWith('.html'));

describe('web manifest', () => {
  it('is linked from every page', () => {
    for (const f of pages) {
      const root = parse(readFileSync(f, 'utf8'));
      expect(root.querySelector('link[rel="manifest"]')?.getAttribute('href'), f).toBe(
        '/manifest.webmanifest',
      );
      expect(root.querySelector('meta[name="theme-color"]')?.getAttribute('content'), f).toBe('#43215A');
    }
  });

  const manifest = JSON.parse(readFileSync(join(DIST, 'manifest.webmanifest'), 'utf8'));
  it('has name, colours and display', () => {
    expect(manifest.name).toBe('Mi Cakes');
    expect(manifest.short_name.length).toBeLessThanOrEqual(12);
    expect(manifest.theme_color).toBe('#43215A');
    expect(manifest.background_color).toBe('#F0E4F0');
    expect(manifest.display).toBe('standalone');
    expect(manifest.start_url).toBe('/');
  });
  it('has 192, 512 and maskable icons that exist', () => {
    const sizes = manifest.icons.map((i: { sizes: string; purpose?: string }) => `${i.sizes}:${i.purpose ?? 'any'}`);
    expect(sizes).toEqual(expect.arrayContaining(['192x192:any', '512x512:any', '512x512:maskable']));
    for (const i of manifest.icons) expect(existsSync(join(DIST, i.src)), i.src).toBe(true);
  });
  it('registers no service worker', () => {
    for (const f of pages) expect(readFileSync(f, 'utf8')).not.toContain('serviceWorker');
  });
});

describe('icon source', () => {
  it('uses the logo mark, not the full logo', () => {
    const src = readFileSync(join(process.cwd(), 'src/pages/icons/[name].png.ts'), 'utf8');
    expect(src).toContain('logo-mark.png');
    expect(src).not.toContain('logo-main');
  });
});
