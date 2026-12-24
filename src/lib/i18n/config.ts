/**
 * i18n Configuration — Rayen Mkadmini Portfolio
 * next-intl v4 configuration
 */

import { siteConfig } from '@/lib/data/site';

export const i18nConfig = {
  locales: siteConfig.i18n.locales,
  defaultLocale: siteConfig.i18n.defaultLocale,
  localePrefix: 'always' as const,
} as const;

export type Locale = (typeof i18nConfig.locales)[number];

// Pathname configuration for next-intl v4
export const pathnames = {
  '/': '/',
  '/about': {
    en: '/about',
    fr: '/a-propos',
    ar: '/عني',
    'ar-TN': '/عني',
  },
  '/projects': {
    en: '/projects',
    fr: '/projets',
    ar: '/مشاريع',
    'ar-TN': '/مشاريع',
  },
  '/projects/[slug]': {
    en: '/projects/[slug]',
    fr: '/projets/[slug]',
    ar: '/مشاريع/[slug]',
    'ar-TN': '/مشاريع/[slug]',
  },
  '/skills': {
    en: '/skills',
    fr: '/competences',
    ar: '/مهارات',
    'ar-TN': '/مهارات',
  },
  '/experience': {
    en: '/experience',
    fr: '/experience',
    ar: '/خبرة',
    'ar-TN': '/خبرة',
  },
  '/services': {
    en: '/services',
    fr: '/services',
    ar: '/خدمات',
    'ar-TN': '/خدمات',
  },
  '/contact': {
    en: '/contact',
    fr: '/contact',
    ar: '/اتصال',
    'ar-TN': '/اتصال',
  },
  '/resume': {
    en: '/resume',
    fr: '/cv',
    ar: '/سيرة-ذاتية',
    'ar-TN': '/سيرة-ذاتية',
  },
  '/blog': {
    en: '/blog',
    fr: '/blog',
    ar: '/مدونة',
    'ar-TN': '/مدونة',
  },
  '/uses': {
    en: '/uses',
    fr: '/utilise',
    ar: '/أدوات',
    'ar-TN': '/أدوات',
  },
  '/privacy': {
    en: '/privacy',
    fr: '/confidentialite',
    ar: '/خصوصية',
    'ar-TN': '/خصوصية',
  },
} as const;

export const localeNames = siteConfig.i18n.localeNames;
export const localeFlags = siteConfig.i18n.localeFlags;
export const rtlLocales = siteConfig.i18n.rtlLocales;

export function isRTL(locale: Locale): boolean {
  return (rtlLocales as readonly string[]).includes(locale);
}

export function getLocaleDirection(locale: Locale): 'ltr' | 'rtl' {
  return isRTL(locale) ? 'rtl' : 'ltr';
}