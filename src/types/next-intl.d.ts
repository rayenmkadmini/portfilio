/**
 * Type augmentation for next-intl
 *
 * Workaround for TypeScript module resolution issues with next-intl v4
 * conditional exports in Next.js 16 App Router.
 */

declare module 'next-intl' {
  export {
    useLocale,
    useTranslations,
    useFormatter,
    useMessages,
    useNow,
    useTimeZone,
    useExtracted,
    NextIntlClientProvider,
    IntlProvider,
  } from 'next-intl/dist/esm/production/index.react-client';
}