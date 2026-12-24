# SECURITY RUNTIME REPORT — Phase 8

**Date**: 2026-12-24
**Dependency Audit (`npm audit --omit=dev --audit-level=moderate`)**: **0 vulnerabilities (PASS)**

## HTTP Security Headers Configured (`next.config.ts`)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `X-DNS-Prefetch-Control: on`
- `poweredByHeader: false` (strips `X-Powered-By: Next.js`)

## Runtime Protections (`/api/contact`)
- Zod v4 (`4.6.7`) strict schema with `.trim()` and `.max()` bounds.
- Content-Type check (`415` on non-JSON).
- Hidden honeypot field silently drops spam submissions.
- HTML escaping (`escapeHtml`) before building email HTML body.
- Persistent Upstash Redis REST rate limiting (5 req / 15 min / IP) when env vars are set; bounded in-memory fallback otherwise.
- Zero PII logging.
- Honest `503` in production if email credentials are absent.

## Deferred Runtime Item
- Live header verification and runtime error log inspection on Vercel Preview: **BLOCKED** pending Preview deployment.
- Strict Content-Security-Policy (CSP): intentionally deferred until Preview URL verification so inline Next.js hydration/JSON-LD scripts are tested safely with nonces/hashes.
