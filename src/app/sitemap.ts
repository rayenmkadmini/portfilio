/**
 * Sitemap — Rayen Mkadmini Portfolio
 */

import { siteConfig } from '@/lib/data/site';
import { projectsData } from '@/lib/data/projects';

const locales = siteConfig.i18n.locales;
const basePaths = [
  '',
  '/about',
  '/projects',
  ...projectsData.map((project) => `/projects/${project.slug}`),
  '/skills',
  '/experience',
  '/services',
  '/contact',
  '/resume',
  '/uses',
  '/privacy',
];

export default function sitemap() {
  const urls = basePaths.flatMap(path =>
    locales.map(locale => ({
      url: `${siteConfig.url}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1.0 : 0.8,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map(l => [l, `${siteConfig.url}/${l}${path}`])
          ),
          'x-default': `${siteConfig.url}/en${path}`,
        },
      },
    }))
  );

  return urls;
}