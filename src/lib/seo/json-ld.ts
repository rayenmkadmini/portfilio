/**
 * JSON-LD Structured Data — Rayen Mkadmini Portfolio
 *
 * Generates schema.org structured data for the Person entity,
 * WebSite, and per-page breadcrumbs.
 *
 * Only verified facts are included. Social profile URLs come from
 * siteConfig and should be verified by the owner before production.
 */

import { siteConfig } from '@/lib/data/site';
import type { Locale } from '@/lib/i18n/config';

/** Canonical Person entity @id — stable across all pages */
export const PERSON_ID = `${siteConfig.url}/#person`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

/**
 * Person schema — the canonical identity entity.
 * Rendered on every page via the locale layout so search engines
 * and AI answer engines can resolve the entity consistently.
 */
export function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: siteConfig.name,
    alternateName: ['ريان المقدميني'],
    jobTitle: 'Founder & CEO',
    description: siteConfig.seo.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/og-image.jpg`,
    worksFor: {
      '@type': 'Organization',
      name: 'NUQYAN',
    },
    knowsAbout: [
      'Software Development',
      'Full-Stack Development',
      'Artificial Intelligence',
      'Automation',
      'Web Development',
      'Database Engineering',
      'UI/UX Design',
      'Graphic Design',
      'Robotics',
    ],
    sameAs: [
      siteConfig.social.github,
      siteConfig.social.linkedin,
      siteConfig.social.twitter,
    ].filter(Boolean),
  };
}

/**
 * WebSite schema — identifies the site itself.
 */
export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.brandName,
    description: siteConfig.seo.description,
    inLanguage: ['en', 'fr', 'ar', 'ar-TN'],
    publisher: { '@id': PERSON_ID },
  };
}

/**
 * ProfilePage schema — for the about/home pages.
 */
export function getProfilePageSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${siteConfig.url}/${locale}`,
    name: `${siteConfig.name} — ${siteConfig.tagline}`,
    inLanguage: locale,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  };
}

/**
 * BreadcrumbList schema for a given page path.
 */
export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

/**
 * Serialize a schema object to a <script> tag string.
 */
export function schemaScript(schema: object): string {
  return JSON.stringify(schema);
}