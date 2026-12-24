/**
 * I18n Provider — Rayen Mkadmini Portfolio
 * next-intl v4 provider wrapper
 */

'use client';

import { NextIntlClientProvider } from 'next-intl';
import type { Locale } from '@/lib/i18n/config';

interface I18nProviderProps {
  children: React.ReactNode;
  locale: Locale;
  messages: Record<string, unknown>;
}

export function I18nProvider({ children, locale, messages }: I18nProviderProps) {
  const direction = locale === 'ar' || locale === 'ar-TN' ? 'rtl' : 'ltr';

  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone="Africa/Tunis">
      <div dir={direction} lang={locale} className="flex min-h-screen flex-col">
        {children}
      </div>
    </NextIntlClientProvider>
  );
}