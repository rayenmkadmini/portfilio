# NEXT ACTIONS — Post Phase 4

## Priority Order for Phase 5

### P1 — Unblock & Harden
1. Run `npx playwright install chromium` and execute `npm run test:e2e` across all 4 locales (`en`, `fr`, `ar`, `ar-TN`), project detail pages, 404 handling, and contact form validation. Expand E2E to test interactive language switching and keyboard navigation.
2. Evaluate and execute `zod` v4 upgrade (resolves `GHSA-mrhx-c7xc-m3w5`) carefully, updating `ContactForm.tsx` and `src/app/api/contact/route.ts` and verifying with `type-check`, `test`, and `build`.
3. Replace the in-memory rate limiter in `src/app/api/contact/route.ts` with Upstash Redis (or similar) and wire an email provider (e.g., Resend) behind environment variables before production launch.

### P2 — Remaining Content Localization & Polish
4. Translate remaining hardcoded English page bodies across `en`, `fr`, `ar`, `ar-TN`:
   - `resume/page.tsx`
   - `uses/page.tsx`
   - `privacy/page.tsx`
   - `blog/page.tsx`
   - Project, Experience, and Service descriptions
5. Clean up the 36 remaining ESLint warnings (unused `cn`/icon imports, `next/image` migration where real images exist, `console.log` in `/api/contact`, `any` in `SkillCategory.tsx` / `config.ts` / `global.d.ts`).
6. Keep `siteConfig.features.blog` gated cleanly or remove dead `/blog/[slug]` / `#` links until real posts exist.

### P3 — Owner Assets & Pre-Deployment
7. Replace placeholder project visuals with real screenshots and add `public/resume.pdf`.
8. Owner verification of founding dates, client claims, social URLs, contact email, and Privacy Policy.
9. Run Lighthouse / Core Web Vitals / axe-core audit on preview deployment before any production promotion.
