export interface NavItem {
  label: string;
  href: string;
}

/** Header nav from DESIGN.md, in order. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Cakes', href: '/cakes/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

/** `../pages/gallery.astro` or `../pages/gallery/index.astro` → `/gallery/`. */
export function pagePathFromFile(file: string): string {
  const route = file
    .replace(/^.*\/pages\//, '')
    .replace(/\.astro$/, '')
    .replace(/(^|\/)index$/, '');
  return route ? `/${route}/` : '/';
}

/** Nav links only to pages that exist, so the nav never has a broken link (SEO #9). */
export function visibleNav(items: NavItem[], pageFiles: string[]): NavItem[] {
  const paths = new Set(pageFiles.map(pagePathFromFile));
  return items.filter((item) => paths.has(item.href));
}
