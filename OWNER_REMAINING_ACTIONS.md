# OWNER REMAINING ACTIONS

1. **Authorize Git commit/push & Vercel project link** (Preview only, never Production).
2. **Configure Preview-only environment variables in Vercel**:
   - `RESEND_API_KEY`
   - `CONTACT_FROM_EMAIL` (verified sender domain)
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
   - Confirm `CONTACT_EMAIL`
3. **Authorize one test recipient email** to verify live `/api/contact` delivery on Preview.
4. **Supply missing personal assets & facts** (`OWNER_CONTENT_REQUIRED.md`):
   - `public/resume.pdf`
   - Real project screenshots
   - Verified dates, metrics, social URLs, and Privacy Policy review
5. **Run Lighthouse** (EN & AR, desktop & mobile) against the live Preview URL and record real scores in `LIGHTHOUSE_REPORT.md`.
6. **Review & approve** before promoting any Preview deployment to Production.
