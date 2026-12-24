# OWNER APPROVAL CHECKLIST

Complete and sign off before promoting to production:

## Content & Assets
- [ ] Upload final PDF resume to `public/resume.pdf`.
- [ ] Supply real project screenshots (replacing editorial monogram cover cards when ready).
- [ ] Confirm accuracy of NUQYAN founding date, Graphic Design dates/company, and all metrics (`6+`, `20+`, `100%`).
- [ ] Confirm all social profile URLs in `src/lib/data/site.ts` (GitHub, LinkedIn, Twitter/X, Instagram, YouTube).
- [ ] Confirm primary contact email (`hello@rayenmkadmini.com` vs `@nuqyan.tn`).
- [ ] Confirm Privacy Policy wording in `src/app/[locale]/privacy/page.tsx`.
- [ ] Decide whether `/blog` remains visible while `siteConfig.features.blog` is `false`.

## Infrastructure & Secrets (Vercel Preview First)
- [ ] Link local repository / GitHub branch to the Vercel project.
- [ ] Provision `RESEND_API_KEY` and verify sender domain for `CONTACT_FROM_EMAIL`.
- [ ] Provision `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for persistent serverless rate limiting.
- [ ] Authorize one test recipient email for verifying `/api/contact` on the Preview URL.

## Explicit Release Approvals
- [ ] Approve Git commit & push of branch for Vercel Preview deployment.
- [ ] Review live Preview URL + Lighthouse results (EN & AR, desktop & mobile).
- [ ] Explicitly approve Production promotion in Vercel.
