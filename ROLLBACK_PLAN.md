# ROLLBACK PLAN — Rayen Mkadmini Portfolio

## Scenario 1: Bad Vercel Production Deployment
1. Open Vercel Dashboard → Project → **Deployments**.
2. Locate the last known-good production deployment.
3. Click **⋯ → Instant Rollback** (zero rebuild wait).
4. Verify `/en`, `/ar`, `/sitemap.xml`, and `/api/contact`.

## Scenario 2: Contact Form / Email Outage
1. Check Vercel runtime logs for `502` or `503` responses on `/api/contact` (no PII is logged).
2. Confirm `RESEND_API_KEY`, `CONTACT_EMAIL`, and `CONTACT_FROM_EMAIL` are valid.
3. Users can always fall back to the direct `mailto:` link displayed in Footer, Contact page, and Contact CTA.

## Scenario 3: Git Code Rollback
1. Identify the offending commit via `git log --oneline -n 10`.
2. Revert cleanly: `git revert <commit-sha>` (never force-push `main`).
3. Re-run `npm run type-check && npm run test && npm run build` before deploying.

## Scenario 4: Dependency Regression (`zod` v4)
- If an unexpected validation regression appears, revert `package.json` and `package-lock.json` to the previous lockfile commit and re-run `npm install`. (Note: reverting to `zod@3.x` re-exposes `GHSA-mrhx-c7xc-m3w5`.)
