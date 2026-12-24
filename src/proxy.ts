/**
 * Proxy — Rayen Mkadmini Portfolio
 * Next.js 16 proxy convention for next-intl v4 locale detection and routing.
 */

import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export function proxy(...args: Parameters<typeof intlMiddleware>) {
  return intlMiddleware(...args);
}

export const config = {
  matcher: ['/', '/(ar-TN|ar|fr|en)/:path*'],
};
