import type { AppRoute, RegulatoryRegion, ServiceCategory } from '../data/pharexcelData';

export type LanguageCode = 'en' | 'es' | 'fr' | 'de' | 'ko' | 'ja' | 'ru' | 'zh' | 'ar' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  abbr: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  htmlLang: string;
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  { code: 'en', abbr: 'ENG', nativeName: 'English', dir: 'ltr', htmlLang: 'en' },
  { code: 'es', abbr: 'SPN', nativeName: 'Español', dir: 'ltr', htmlLang: 'es' },
  { code: 'fr', abbr: 'FRN', nativeName: 'Français', dir: 'ltr', htmlLang: 'fr' },
  { code: 'de', abbr: 'GER', nativeName: 'Deutsch', dir: 'ltr', htmlLang: 'de' },
  { code: 'ko', abbr: 'KOR', nativeName: '한국어', dir: 'ltr', htmlLang: 'ko' },
  { code: 'ja', abbr: 'JPN', nativeName: '日本語', dir: 'ltr', htmlLang: 'ja' },
  { code: 'ru', abbr: 'RUS', nativeName: 'Русский', dir: 'ltr', htmlLang: 'ru' },
  { code: 'zh', abbr: 'CHN', nativeName: '中文', dir: 'ltr', htmlLang: 'zh' },
  { code: 'ar', abbr: 'ARB', nativeName: 'العربية', dir: 'rtl', htmlLang: 'ar' },
  { code: 'hi', abbr: 'HIN', nativeName: 'हिन्दी', dir: 'ltr', htmlLang: 'hi' },
] as const;

export interface ServiceTranslation {
  categoryLabel: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  sectors: string[];
}

export interface IndustryTranslation {
  name: string;
  shortDesc: string;
  scope: string[];
}

export interface AuthorityTranslation {
  fullName: string;
  regionLabel: string;
  jurisdiction: string;
  scope: string;
  pathways: string[];
}

export interface PillarTranslation {
  label: string;
  heading: string;
  points: string[];
}

export interface TeamMemberTranslation {
  designation: string;
  summary: string;
  photoAlt: string;
}

export interface TranslationBundle {
  pageTitles: Record<AppRoute, string>;
  common: {
    location: string;
    contactUs: string;
    viewServices: string;
    logoAria: string;
    logoAlt: string;
    primaryNavAria: string;
    mobileNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageSelectorAria: string;
    languageListAria: string;
  };
  nav: Record<AppRoute, string>;
  footer: {
    tagline: string;
    pagesHeading: string;
    contactHeading: string;
    allRightsReserved: string;
  };
  home: {
    locationShort: string;
    heroTitle: string;
    heroDesc: string;
    exploreServices: string;
    heroCaption: string;
    credentials: Array<{ value: string; label: string }>;
    overviewEyebrow: string;
    overviewHeading: string;
    overviewP1: string;
    overviewP2: string;
    overviewCta: string;
    servicesEyebrow: string;
    servicesHeading: string;
    viewAllServices: string;
    industriesEyebrow: string;
    industriesHeading: string;
    exploreIndustries: string;
    marketAccessEyebrow: string;
    marketAccessHeading: string;
    marketAccessDesc: string;
    marketAccessCta: string;
    whyEyebrow: string;
    whyHeading: string;
    reasons: Array<{ number: string; title: string; body: string }>;
    finalCtaHeading: string;
    finalCtaDesc: string;
  };
  about: {
    eyebrow: string;
    estPrefix: string;
    title: string;
    introBeforeLegal: string;
    introAfterLegal: string;
    whoHeading: string;
    whoParagraphs: string[];
    approachHeading: string;
    approachParagraphs: string[];
    leadershipHeading: string;
    viewDedicatedPage: string;
    pillarsHeading: string;
    pillarPrefix: string;
    pillars: Record<'mission' | 'vision' | 'quality' | 'strategy', PillarTranslation>;
    capabilitiesHeading: string;
    capabilitiesDesc: string;
    capabilitiesList: string[];
  };
  leadership: {
    title: string;
    leadershipHeading: string;
    advisoryHeading: string;
    members: Record<'babarao-vikram' | 'rupavati-vikram' | 'navanish-vikram', TeamMemberTranslation>;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    filterAria: string;
    showingTemplate: string;
    deliverablesHeading: string;
    standardsLabel: string;
    sectorsLabel: string;
    contactAboutService: string;
    publicationsHeading: string;
    publicationsDesc: string;
    categories: Record<ServiceCategory, string>;
    items: Record<string, ServiceTranslation>;
  };
  industries: {
    eyebrow: string;
    title: string;
    description: string;
    ctaHeading: string;
    ctaDesc: string;
    items: Record<string, IndustryTranslation>;
  };
  marketAccess: {
    eyebrow: string;
    title: string;
    description: string;
    pillars: Array<{ index: string; title: string; description: string }>;
    authoritiesHeading: string;
    authoritiesDesc: string;
    authoritiesCountTemplate: string;
    filterAria: string;
    regions: Record<RegulatoryRegion, string>;
    authorities: Record<string, AuthorityTranslation>;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    telephone: string;
    callHint: string;
    email: string;
    emailHint: string;
    secondaryEmail: string;
    secondaryEmailHint: string;
    headquarters: string;
  };
}
