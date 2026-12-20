import type { AppRoute } from '../data/pharexcelData';
import type { LanguageCode } from '../i18n/types';
import {
  DEFAULT_OG_IMAGE,
  PAGE_SEO,
  buildStructuredData,
  getCanonicalUrl,
} from './pageSeo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(data: Record<string, unknown>): void {
  let script = document.head.querySelector<HTMLScriptElement>('#pharexcel-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'pharexcel-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applyPageSeo(
  route: AppRoute,
  language: LanguageCode,
  localizedTitle: string,
): void {
  const seo = PAGE_SEO[route];
  const canonicalUrl = getCanonicalUrl(route);
  const effectiveTitle = language === 'en' ? seo.title : localizedTitle;

  document.title = effectiveTitle;
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'keywords', seo.keywords.join(', '));
  upsertMeta('name', 'robots', 'index, follow');
  upsertCanonical(canonicalUrl);

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:site_name', 'Pharexcel Consulting');
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:title', effectiveTitle);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', effectiveTitle);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE);

  upsertJsonLd(buildStructuredData(route));
}
