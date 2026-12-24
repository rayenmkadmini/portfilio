/**
 * Robots.txt — Rayen Mkadmini Portfolio
 */

import { siteConfig } from '@/lib/data/site';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/private/'],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}