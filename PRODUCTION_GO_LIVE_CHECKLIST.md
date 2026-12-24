# PRODUCTION GO-LIVE CHECKLIST

1. [ ] Every item in `OWNER_APPROVAL_CHECKLIST.md` checked off.
2. [ ] Every row in `PREVIEW_VERIFICATION.md` recorded as **PASS** with real Lighthouse scores.
3. [ ] Environment variables copied from Vercel Preview to Vercel Production:
   - `NEXT_PUBLIC_SITE_URL=https://rayenmkadmini.nuqyan.tn`
   - `CONTACT_EMAIL`
   - `CONTACT_FROM_EMAIL`
   - `RESEND_API_KEY`
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
4. [ ] Local pre-release gates re-confirmed: `type-check`, `lint`, `test`, `test:e2e`, `build`, `npm audit --omit=dev`.
5. [ ] Promote verified Preview deployment to Production in Vercel Dashboard.
6. [ ] Smoke-test live `https://rayenmkadmini.nuqyan.tn`:
   - `/en`, `/fr`, `/ar`, `/ar-TN`
   - `/en/projects/nuqyan` and `/en/projects/does-not-exist` (404)
   - `/sitemap.xml` and `/robots.txt`
   - Single authorized `/api/contact` submission + rate limit header check
7. [ ] Keep `ROLLBACK_PLAN.md` handy (Vercel Instant Rollback).
