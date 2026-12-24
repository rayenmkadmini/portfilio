# DEPLOYMENT RUNBOOK — Rayen Mkadmini Portfolio

> **Do NOT run production deployment without explicit owner approval.**

## 1. Pre-Deployment Checklist
- [ ] All items in `OWNER_CONTENT_REQUIRED.md` supplied and verified.
- [ ] `public/resume.pdf` added.
- [ ] Environment variables configured in Vercel **Preview**:
  - `NEXT_PUBLIC_SITE_URL=https://rayenmkadmini.nuqyan.tn`
  - `CONTACT_EMAIL`
  - `CONTACT_FROM_EMAIL`
  - `RESEND_API_KEY`
  - `UPSTASH_REDIS_REST_URL`
  - `UPSTASH_REDIS_REST_TOKEN`
- [ ] Local gates pass:
  ```bash
  npm run type-check
  npm run lint
  npm run test
  npm run test:e2e
  npm run build
  npm audit --omit=dev --audit-level=moderate
  ```

## 2. Preview Deployment Verification
1. Push approved branch to GitHub (requires owner approval) to trigger Vercel **Preview** deployment.
2. Verify on the Preview URL:
   - `/en`, `/fr`, `/ar`, `/ar-TN` render cleanly with correct `lang` and `dir`.
   - Language switcher switches between all 4 locales.
   - Arabic name reads **`ريان المقدميني`** everywhere.
   - All 6 `/[locale]/projects/[slug]` routes return `200`; unknown slug returns `404`.
   - `/sitemap.xml` and `/robots.txt` return `200`.
   - Contact form delivers a single test email to the owner's test inbox.
   - Run Lighthouse CLI on `/en` and `/ar` (desktop & mobile) and record real scores.

## 3. Production Promotion (Owner Approval Required)
1. Copy verified env vars to Vercel **Production**.
2. Promote the tested Preview deployment in Vercel Dashboard.
3. Confirm DNS/TLS on `https://rayenmkadmini.nuqyan.tn` (only if changed; currently pre-configured).
4. Smoke-test `/en`, `/ar`, `/en/projects/nuqyan`, `/sitemap.xml`, `/robots.txt`.
