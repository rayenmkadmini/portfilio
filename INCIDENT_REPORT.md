# Technical Incident Report — Rayen Mkadmini Portfolio

**Date:** December 24, 2026
**Status:** RESOLVED
**Severity:** Critical (Build-blocking)

---

## Executive Summary

The portfolio application was failing to build due to a misconfigured next-intl v4 setup. The root cause was the absence of the `createNextIntlPlugin` in `next.config.ts`, which prevented the i18n request configuration from being discovered at build time.

---

## Issue #1: "Couldn't find next-intl config file"

### Exact Error
```
Error: Couldn't find next-intl config file. Please follow the instructions at
https://next-intl.dev/docs/getting-started/app-router
    at a.s.locale (src\app\[locale]\layout.tsx:34:37)
```

### Affected Files
- `next.config.ts` (missing plugin)
- `src/i18n/request.ts` (wrong location)
- `i18n.ts`, `i18n-request.ts` (redundant files at root)

### Root Cause
**Primary:** The `createNextIntlPlugin` from `next-intl/plugin` was not being used in `next.config.ts`. Without this plugin, next-intl cannot set up the module alias that maps `next-intl/config` to the actual request configuration file.

**Secondary:** The request configuration file was not at the expected path. next-intl v4 requires the request config to be at either:
- `./src/i18n/request.ts` (preferred when `src/` directory exists)
- `./i18n/request.ts`

### Evidence
From `node_modules/next-intl/dist/cjs/development/plugin.cjs`:
```javascript
// Line 1399: Searches for request config
for (const candidate of [...withExtensions("./i18n/request"), ...withExtensions("./src/i18n/request")])
  if (pathExists(candidate)) return candidate;

// Line 1441: Sets up the alias
const resolveAlias = { "next-intl/config": resolveI18nPath(pluginConfig.requestConfig) };
```

The stub at `node_modules/next-intl/dist/esm/development/config.js`:
```javascript
function getConfig() {
  throw new Error("Couldn't find next-intl config file...");
}
```

This stub is only replaced when the plugin sets up the alias.

### Impact
- Production build fails completely
- All pages with translations fail to prerender
- Development server cannot serve localized pages

### Solution Implemented

1. **Added `createNextIntlPlugin` to `next.config.ts`:**
```typescript
import createNextIntlPlugin from "next-intl/plugin";
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
```

2. **Created proper i18n file structure:**
```
src/
├── i18n/
│   ├── routing.ts    ← defineRouting + createNavigation
│   └── request.ts    ← getRequestConfig (default export)
├── middleware.ts     ← createMiddleware(routing)
```

3. **Removed conflicting files:**
- Deleted `i18n.ts` (root)
- Deleted `i18n-request.ts` (root)
- Deleted `src/i18n.ts`

### Regression Risks
- **Low:** The fix follows the official next-intl v4 architecture
- **Monitor:** Translation loading performance with large message files

---

## Issue #2: TypeScript Cannot Resolve next-intl Exports

### Exact Error
```
src/components/layout/Header.tsx(7,10): error TS2305:
Module '"next-intl"' has no exported member 'useLocale'.
```

### Affected Files
- `src/components/layout/Header.tsx`
- `src/components/layout/Navigation.tsx`
- `src/components/providers/I18nProvider.tsx`
- `src/lib/hooks/useLocale.ts`

### Root Cause
TypeScript 5.9.3 with `moduleResolution: "bundler"` fails to resolve the conditional exports in next-intl v4's package.json. The types exist at `dist/esm/production/index.react-client.d.ts` but TypeScript cannot trace the re-export chain through `use-intl/react`.

### Evidence
- `tsc --traceResolution` shows correct module resolution to `index.react-client.d.ts`
- The file clearly exports `useLocale` and `NextIntlClientProvider`
- The imported submodules (`use-intl/react`) exist and have types
- This appears to be a TypeScript bug with deep re-export chains

### Impact
- TypeScript compilation fails
- Build blocked at type-checking stage

### Solution Implemented
Created type augmentation file at `src/types/next-intl.d.ts`:
```typescript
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
```

### Regression Risks
- **Low:** Type augmentation is a standard TypeScript pattern
- **Monitor:** If next-intl fixes their exports in a future version, this file can be removed

---

## Issue #3: Conflicting i18n Configuration Files

### Affected Files
- `i18n.ts` (root) — deleted
- `i18n-request.ts` (root) — deleted
- `src/i18n.ts` — deleted
- `src/lib/i18n/routing.ts` — updated to re-export from canonical location

### Root Cause
Multiple previous attempts to configure next-intl created redundant and conflicting files. The project had 5+ files attempting to serve the same purpose with different import paths.

### Solution Implemented
Consolidated to the official next-intl v4 architecture:
- `src/i18n/routing.ts` — single source of truth for routing
- `src/i18n/request.ts` — single source of truth for messages
- `src/lib/i18n/routing.ts` — re-exports for backward compatibility

---

## Files Modified

| File | Action | Purpose |
|------|--------|---------|
| `next.config.ts` | Modified | Added `createNextIntlPlugin` |
| `src/i18n/routing.ts` | Created | Canonical routing configuration |
| `src/i18n/request.ts` | Created | Canonical request configuration |
| `src/middleware.ts` | Modified | Updated import path |
| `src/lib/i18n/routing.ts` | Modified | Re-exports from canonical location |
| `src/lib/hooks/useLocale.ts` | Modified | Fixed import |
| `src/components/layout/Header.tsx` | Modified | Fixed import |
| `src/components/layout/Navigation.tsx` | Modified | Fixed import |
| `src/components/providers/I18nProvider.tsx` | Modified | Removed @ts-ignore |
| `src/types/next-intl.d.ts` | Created | Type augmentation workaround |
| `i18n.ts` | Deleted | Redundant |
| `i18n-request.ts` | Deleted | Redundant |
| `src/i18n.ts` | Deleted | Redundant |

---

## Verification Results

### Build Status
```
✓ Compiled successfully in 6.5s
✓ Running TypeScript ... Finished TypeScript in 6.8s
✓ Generating static pages using 7 workers (51/51) in 1431ms
```

### All Routes Generated
- `/` (static)
- `/[locale]` and all subpages (dynamic)
- `/api/contact` (dynamic)
- `/robots.txt`, `/sitemap.xml` (static)

---

## Remaining Items (Non-blocking)

1. **metadataBase warning:** Add `metadataBase` URL to layout for proper Open Graph images
2. **Middleware deprecation:** Next.js 16 suggests renaming `middleware` to `proxy` (future consideration)
3. **Translation completeness:** Verify all 4 locales have complete translations

---

## Recommendations

1. **Add metadataBase** to `src/app/[locale]/layout.tsx` for SEO
2. **Run translation audit** to ensure all keys exist in all locales
3. **Consider removing type augmentation** if next-intl fixes exports in future versions
4. **Add E2E tests** for locale switching and RTL support
