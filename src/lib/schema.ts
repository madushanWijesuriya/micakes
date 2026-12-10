import { business, isBusinessComplete } from '../data/business';

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(crumbs: Crumb[], site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: new URL(crumb.path, site).href,
    })),
  };
}

/** Bakery (LocalBusiness) schema; null while NAP is incomplete. */
export function bakerySchema(site: URL, image: string) {
  if (!isBusinessComplete || !business.address) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: business.name,
    slogan: business.tagline,
    url: site.href,
    image,
    telephone: business.telephone,
    address: { '@type': 'PostalAddress', ...business.address },
    areaServed: { '@type': 'AdministrativeArea', name: business.areaServed },
  };
}
