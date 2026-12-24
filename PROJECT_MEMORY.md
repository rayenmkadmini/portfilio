# PROJECT MEMORY — Rayen Mkadmini Personal Portfolio

## Project Overview
Personal portfolio website for **Rayen Mkadmini** — Founder & CEO of NUQYAN, Software Developer, Full-Stack Developer, AI & Automation Enthusiast, and Creative Technology Professional based in Tunisia.

## Verified Technical Stack (Phase 4 Baseline)
- **Framework**: Next.js 16.5.3 (App Router, Turbopack, `src/proxy.ts`)
- **React**: 19.3.1
- **Language**: TypeScript 5 (strict) — `npm run type-check`: **PASS**
- **Styling**: Tailwind CSS 4.3.3 (`@theme inline` + `@layer base`, dark editorial `#0a0a0a` + `#d4a853`)
- **Internationalization**: `next-intl` v4.17.0 with `createNextIntlPlugin` + `setRequestLocale` (full SSG)
- **Locales**: `en` (default), `fr`, `ar` (RTL), `ar-TN` (RTL, Tunisian Arabic)
- **ESLint**: ESLint 10 flat config (`eslint-config-next`) — **0 errors, 36 warnings**
- **Unit Testing**: Vitest (`npm run test`: **3/3 files, 10/10 tests PASS**)
- **E2E Testing**: Playwright configured (`e2e/portfolio.spec.ts`); browser binary mismatch on local machine (`1260` expected vs `1259` installed)
- **Static Output**: **74/74 SSG pages** (`●`) including 24 `/[locale]/projects/[slug]` detail routes
- **Primary Domain**: `https://rayenmkadmini.nuqyan.tn`
- **Secondary Domain**: `https://rayenmkadmini.vercel.app`

## Phase Status
- [x] PHASE 0: Repository audit
- [x] PHASE 1–2: Architecture, recovery, and next-intl v4 setup
- [x] PHASE 3: SEO foundation, core i18n wiring, RTL/LTR engineering, CSS/design-system fixes, ESLint config recovery
- [x] PHASE 4: Zero ESLint errors, Contact components localization, shared `projectsData` + `/[locale]/projects/[slug]` SSG detail routes, `setRequestLocale` full SSG (74/74 pages), `src/middleware.ts` -> `src/proxy.ts`, Vitest suite + Playwright config, SSG HTML verification, security audit
- [ ] PHASE 5: Full secondary-page content localization (`resume`, `uses`, `privacy`, `blog`, project/experience/service prose), Zod v4 upgrade (`GHSA-mrhx-c7xc-m3w5`), Playwright Chromium install & live E2E pass, ESLint warning cleanup (36 -> 0), real owner assets & content

## Known Security / Dependency Note
- `npm audit --omit=dev`: **1 high severity advisory** — `zod <4.6.6` (`GHSA-mrhx-c7xc-m3w5`, breaking upgrade to Zod v4). Deferred to Phase 5 to avoid unplanned major-version churn.

## Remaining Owner Inputs (Do Not Fabricate)
- [ ] Verified NUQYAN founding date
- [ ] Graphic Design role dates and company name
- [ ] Real project screenshots/images and verified public links
- [ ] Verified contact email & social profile URLs
- [ ] Final PDF resume (`public/resume.pdf`)
- [ ] Legal review of Privacy Policy content
