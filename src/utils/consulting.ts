import type {
  AppRoute,
  RegulatoryAuthority,
  RegulatoryRegion,
  ServiceCategory,
  ServiceOffering,
} from '../data/pharexcelData';

const VALID_ROUTES: readonly AppRoute[] = [
  '/',
  '/about',
  '/leadership',
  '/services',
  '/industries',
  '/market-access',
  '/contact',
];

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'Pharexcel Consulting — Clinical Research, Regulatory & Toxicology',
  '/about': 'About Us — Pharexcel Consulting',
  '/leadership': 'Leadership & Advisory — Pharexcel Consulting',
  '/services': 'Services — Pharexcel Consulting',
  '/industries': 'Industries — Pharexcel Consulting',
  '/market-access': 'Market Access — Pharexcel Consulting',
  '/contact': 'Contact Us — Pharexcel Consulting',
};

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.trim().replace(/\/+$/, '') || '/';
  if ((VALID_ROUTES as readonly string[]).includes(cleaned)) {
    return cleaned as AppRoute;
  }
  return '/';
}

export function getPageTitle(route: AppRoute): string {
  return ROUTE_TITLES[route];
}

export function filterServicesByCategory(
  services: ServiceOffering[],
  category: ServiceCategory,
): ServiceOffering[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((item) => item.category === category);
}

export function filterAuthoritiesByRegion(
  authorities: RegulatoryAuthority[],
  region: RegulatoryRegion,
): RegulatoryAuthority[] {
  if (region === 'all') {
    return authorities;
  }
  return authorities.filter((authority) => authority.region === region);
}

export function findServiceById(
  services: ServiceOffering[],
  id: string,
): ServiceOffering | undefined {
  return services.find((item) => item.id === id);
}

export function formatTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}
