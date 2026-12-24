/**
 * Locale Layout — Rayen Mkadmini Portfolio
 *
 * Owns the <html> and <body> tags so that lang and dir reflect
 * the active locale. This is the official next-intl App Router pattern:
 * the root layout is delegated to the [locale] segment because every
 * rendered page lives under a locale prefix (enforced by middleware).
 */

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Geist, Geist_Mono } from 'next/font/google';
import { Noto_Sans_Arabic } from 'next/font/google';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { getPageMetadata } from '@/lib/seo/page-metadata';
import { I18nProvider } from '@/components/providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/lib/data/site';
import {
  getPersonSchema,
  getWebSiteSchema,
  getProfilePageSchema,
} from '@/lib/seo/json-ld';
import type { Locale } from '@/lib/i18n/config';
import '../globals.css';

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: '--font-arabic',
  subsets: ['arabic'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const rtlLocales: readonly string[] = ['ar', 'ar-TN'];

export function generateStaticParams() {
  return siteConfig.i18n.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata({ locale, namespace: 'home', isHome: true });
}

export default async function LocaleLayout({
  children,
  params: paramsPromise,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await paramsPromise;

  const validLocales: readonly string[] = siteConfig.i18n.locales;
  if (!validLocales.includes(locale)) {
    notFound();
  }

  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);
  const isRtl = rtlLocales.includes(locale);
  const messages = await getMessages({ locale: typedLocale });
  const tCommon = await getTranslations({ locale: typedLocale, namespace: 'common' });

  const jsonLd = [
    getPersonSchema(),
    getWebSiteSchema(),
    getProfilePageSchema(typedLocale),
  ];

  return (
    <html
      lang={locale}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansArabic.variable} h-full antialiased`}
    >
      <head>
        {jsonLd.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <I18nProvider locale={typedLocale} messages={messages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-accent focus:text-black"
          >
            {tCommon('accessibility.skipToContent')}
          </a>
          <Header />
          <main id="main-content" className="flex-1 pt-16 lg:pt-20">
            {children}
          </main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}