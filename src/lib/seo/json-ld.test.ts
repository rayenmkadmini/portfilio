import { describe, it, expect } from 'vitest';
import {
  PERSON_ID,
  WEBSITE_ID,
  getPersonSchema,
  getWebSiteSchema,
  getProfilePageSchema,
  getBreadcrumbSchema,
} from './json-ld';

describe('JSON-LD schema builders', () => {
  it('includes schema.org @context and canonical @id on Person schema', () => {
    const person = getPersonSchema();
    expect(person['@context']).toBe('https://schema.org');
    expect(person['@type']).toBe('Person');
    expect(person['@id']).toBe(PERSON_ID);
    expect(person.worksFor.name).toBe('NUQYAN');
    expect(person.sameAs.length).toBeGreaterThan(0);
  });

  it('includes all four supported locales in WebSite schema', () => {
    const site = getWebSiteSchema();
    expect(site['@context']).toBe('https://schema.org');
    expect(site['@type']).toBe('WebSite');
    expect(site['@id']).toBe(WEBSITE_ID);
    expect(site.inLanguage).toEqual(['en', 'fr', 'ar', 'ar-TN']);
    expect(site.publisher).toEqual({ '@id': PERSON_ID });
  });

  it('generates localized ProfilePage schema linked to WebSite and Person', () => {
    const page = getProfilePageSchema('ar-TN');
    expect(page['@context']).toBe('https://schema.org');
    expect(page['@type']).toBe('ProfilePage');
    expect(page.inLanguage).toBe('ar-TN');
    expect(page.url.endsWith('/ar-TN')).toBe(true);
    expect(page.isPartOf).toEqual({ '@id': WEBSITE_ID });
    expect(page.mainEntity).toEqual({ '@id': PERSON_ID });
  });

  it('builds sequential 1-indexed BreadcrumbList items', () => {
    const breadcrumbs = getBreadcrumbSchema([
      { name: 'Home', path: '/en' },
      { name: 'Projects', path: '/en/projects' },
      { name: 'NUQYAN', path: '/en/projects/nuqyan' },
    ]);
    expect(breadcrumbs['@context']).toBe('https://schema.org');
    expect(breadcrumbs['@type']).toBe('BreadcrumbList');
    expect(breadcrumbs.itemListElement).toHaveLength(3);
    expect(breadcrumbs.itemListElement[0].position).toBe(1);
    expect(breadcrumbs.itemListElement[2].position).toBe(3);
    expect(breadcrumbs.itemListElement[2].item).toContain('/en/projects/nuqyan');
  });
});
