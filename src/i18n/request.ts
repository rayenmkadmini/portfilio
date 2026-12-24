/**
 * i18n Request Configuration — Rayen Mkadmini Portfolio
 * next-intl v4 official architecture
 *
 * This file MUST be at src/i18n/request.ts (or i18n/request.ts) for the
 * createNextIntlPlugin to discover it automatically.
 * It must have a default export created by getRequestConfig.
 */

import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ requestLocale }) => {
  // Await the locale provided by the middleware
  const requested = await requestLocale;

  // Validate that the incoming locale is supported
  const locale =
    requested && ['en', 'fr', 'ar', 'ar-TN'].includes(requested)
      ? requested
      : 'en';

  return {
    locale,
    timeZone: 'Africa/Tunis',
    messages: (await import(`../lib/i18n/translations/${locale}.json`)).default,
  };
});