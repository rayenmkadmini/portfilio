/**
 * Page Metadata Helper — Rayen Mkadmini Portfolio
 *
 * Generates consistent, localized Metadata for each page using
 * the seo.{namespace} translation keys.
 */

import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { siteConfig } from '@/lib/data/site';

const ogLocaleMap: Record<string, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  ar: 'ar_AR',
  'ar-TN': 'ar_TN',
};

interface PageMetadataOptions {
  locale: string;
  /** seo namespace key, e.g. 'about', 'projects' */
  namespace: string;
  /** Whether this is the homepage (uses seo.home) */
  isHome?: boolean;
}

export async function getPageMetadata({
  locale,
  namespace,
  isHome = false,
}: PageMetadataOptions): Promise<Metadata> {
  const validLocale = siteConfig.i18n.locales.includes(locale as never)
    ? locale
    : siteConfig.i18n.defaultLocale;

  const seoNamespace = isHome ? 'seo.home' : `seo.${namespace}`;
  const t = await getTranslations({ locale: validLocale, namespace: seoNamespace });

  const canonicalPath = isHome ? '' : `/${namespace}`;
  const ogLocale = ogLocaleMap[validLocale] ?? 'en_US';
  const alternateLocale = Object.entries(ogLocaleMap)
    .filter(([key]) => key !== validLocale)
    .map(([, value]) => value);

  return {
    metadataBase: new URL(siteConfig.url),
    title: t('title'),
    description: t('description'),
    keywords: t('keywords').split(', '),
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: `/${validLocale}${canonicalPath}`,
      languages: {
        en: `/en${canonicalPath}`,
        fr: `/fr${canonicalPath}`,
        ar: `/ar${canonicalPath}`,
        'ar-TN': `/ar-TN${canonicalPath}`,
        'x-default': `/en${canonicalPath}`,
      },
    },
    openGraph: {
      type: 'website',
      locale: ogLocale,
      alternateLocale,
      url: `${siteConfig.url}/${validLocale}${canonicalPath}`,
      siteName: siteConfig.brandName,
      title: t('title'),
      description: t('description'),
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title: t('title'),
      description: t('description'),
      images: ['/og-image.jpg'],
    },
  };
}