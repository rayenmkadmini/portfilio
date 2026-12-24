# SECURITY AUDIT — Phase 6

**Date**: 2026-12-24
**Production Audit (`npm audit --omit=dev --audit-level=moderate`)**: **0 vulnerabilities (PASS)**

## 1. Remediated Advisory: `GHSA-mrhx-c7xc-m3w5` (`zod`)
- **Previous**: `zod@3.25.76` (high severity — memory exhaustion on oversized constrained collections).
- **Remediation**: Upgraded to **`zod@4.6.7`** + **`@hookform/resolvers@^5.2.0`** (compatible with Zod v4).
- **Schema Migration**: Updated `src/app/api/contact/route.ts` and `src/components/contact/ContactForm.tsx` to Zod v4 idioms (`z.email()`, `z.flattenError()`, `.trim()`, strict `.max()` bounds).
- **Verification**: `npm audit --omit=dev` → **`found 0 vulnerabilities`**.
- **Note**: Used `--legacy-peer-deps` strictly due to unrelated devDep `@testing-library/react@14.3.1` declaring `peer react@"^18.0.0"` on React `19.3.1`.

## 2. Contact Endpoint (`/api/contact`) Review
- **Content-Type enforcement**: Rejects non-JSON requests with `415`.
- **Input validation**: Strict Zod v4 schema (`name ≤ 100`, `email ≤ 254`, `subject ≤ 200`, `message ≤ 5000`, `honeypot` max 0).
- **Spam/abuse protection**: Hidden honeypot field silently accepts bot submissions without delivering email.
- **Rate limiting**: Persistent Upstash Redis REST pipeline (`INCR` + `EXPIRE NX`, 5 req / 15 min / IP) when `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` are set; bounded in-memory fallback (max 5000 keys) for dev/local single-instance use.
- **XSS/HTML safety**: All user-provided strings escaped (`escapeHtml`) before insertion into email HTML body.
- **Privacy**: Zero PII logged to console or server logs.
- **Honest failure mode**: In production without `RESEND_API_KEY`/`CONTACT_EMAIL`, returns `503` rather than falsely claiming delivery.

## 3. Residual Security Conditions
- **OWNER ACTION REQUIRED**: Provision `RESEND_API_KEY`, `CONTACT_EMAIL`, `CONTACT_FROM_EMAIL`, and Upstash Redis env vars in Vercel before launch.
- **RECOMMENDED**: Add HTTP security headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`) in `next.config.ts` or Cloudflare once the preview deployment is verified.
