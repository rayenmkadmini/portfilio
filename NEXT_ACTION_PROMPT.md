# NEXT ACTION — OWNER-AUTHORIZED PREVIEW DEPLOY

**Phase 8 Verdict**: **BLOCKED** (local engineering 100% green; external Preview deploy & Lighthouse await owner authorization and credentials).

## Steps Once Owner Approves
1. Commit the working tree cleanly on a feature/release branch and link the repo to Vercel (`vercel link`).
2. Add Preview-only env vars (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`).
3. Deploy **Preview only** (`vercel deploy`, NOT `--prod`). Record Preview URL and deployment ID in `PREVIEW_DEPLOYMENT_EVIDENCE.md`.
4. Run Lighthouse (EN/AR desktop & mobile) against Preview and record actual scores in `LIGHTHOUSE_REPORT.md`.
5. Verify live security headers (`curl -I`), `/api/contact` rate limiting, and one authorized test email.
6. Fix any reproducible Preview-only issues, re-run full local gates, then ask owner for explicit Production promotion approval.
