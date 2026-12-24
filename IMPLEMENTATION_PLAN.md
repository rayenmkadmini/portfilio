# IMPLEMENTATION PLAN — Rayen Mkadmini Portfolio

## Completed Phases
- **Phase 0**: Repository audit & initial memory.
- **Phase 1–2**: Next.js 16 + Tailwind v4 + `next-intl` v4 plugin architecture, pages, and translation JSONs.
- **Phase 3 (2026-12-24)**: SEO foundation, core i18n wiring, RTL/LTR engineering, Tailwind v4 CSS reset & dark theme lock, `.btn-base` variants, ESLint flat config recovery.
- **Phase 4 (2026-12-24)**:
  - Fixed all 20 ESLint errors (`0 errors, 36 warnings`).
  - Localized `ContactForm` (fixed honeypot binding + `<Link>`), `ContactInfo` (fixed `<dd>`), `SocialLinks`.
  - Fixed 2 `MISSING_MESSAGE` keys (`projects.filters.all`, `experience.currentRole.position`).
  - Extracted shared `src/lib/data/projects.ts` and built `/[locale]/projects/[slug]/page.tsx` with full SEO/JSON-LD/404 handling.
  - Added project detail URLs to `src/app/sitemap.ts`.
  - Added `setRequestLocale(locale)` across layout & all pages -> **74/74 SSG pages (`●`)**.
  - Migrated `src/middleware.ts` -> `src/proxy.ts` (zero deprecation warnings).
  - Configured Vitest (3 files, 10/10 tests PASS) and Playwright (`e2e/portfolio.spec.ts`).
  - Verified generated SSG HTML across all 4 locales + project detail pages (6/6 PASS).
  - Ran `npm audit --omit=dev` (logged `zod <4.6.6` advisory).

## Upcoming Phases
- **Phase 5 — E2E Execution, Security Upgrade, Warning Zero & Full Body Localization**:
  - Install Playwright Chromium matching v1.66.1 and run full E2E + visual/RTL assertions.
  - Upgrade `zod` to v4+ to clear `GHSA-mrhx-c7xc-m3w5`.
  - Localize `resume`, `uses`, `privacy`, `blog`, and project/experience/service prose across all 4 locales.
  - Clear remaining 36 ESLint warnings.
- **Phase 6 — Owner Content, Performance & Production Readiness**:
  - Real media assets, `public/resume.pdf`, verified email/social/dates.
  - Real email delivery + persistent rate limiting on `/api/contact`.
  - Lighthouse, Core Web Vitals, axe-core, and preview deployment sign-off.
