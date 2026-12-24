/**
 * useLocale Hook — Rayen Mkadmini Portfolio
 */

'use client';

import { useLocale as useNextIntlLocale } from 'next-intl';
import { localeNames, localeFlags, type Locale } from '@/lib/i18n/config';

export function useLocale() {
  const locale = useNextIntlLocale() as Locale;

  return {
    locale,
    name: localeNames[locale],
    flag: localeFlags[locale],
    isRTL: locale === 'ar' || locale === 'ar-TN',
  };
}