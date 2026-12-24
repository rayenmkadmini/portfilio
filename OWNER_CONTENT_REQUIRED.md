# OWNER CONTENT REQUIRED — Rayen Mkadmini Portfolio

Items below require **direct owner verification or assets**. None were fabricated.

## 1. Missing Assets
- **`public/resume.pdf`** (**OWNER ACTION REQUIRED**): Currently missing (`Test-Path public/resume.pdf` → `False`). Download button on `/[locale]/resume` links to `/resume.pdf`.
- **Project Screenshots** (**OWNER ACTION REQUIRED**): `public/` currently contains only default SVGs and `og-image.jpg`. Real images are needed for all 6 projects (`nuqyan`, `darkgym`, `hajji-erp`, `smart-tataouine`, `bac-ai-studio`, `uec`). Until supplied, bespoke dark editorial monogram cover cards render cleanly.

## 2. Production Credentials (Environment Variables)
Set in Vercel **Preview** first, then **Production** once verified:
- `RESEND_API_KEY`: API key for transactional email delivery on `/api/contact`.
- `CONTACT_EMAIL`: Verified destination inbox (currently placeholder `hello@rayenmkadmini.com`).
- `CONTACT_FROM_EMAIL`: Verified sender domain address (e.g. `Portfolio Contact <contact@rayenmkadmini.nuqyan.tn>`).
- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`: Recommended for persistent serverless rate limiting across Edge/Node instances.

## 3. Personal & Career Facts to Verify
- **Exact NUQYAN founding date** and team size / project count claims (`15+`, `20+`, `6+ years`, `100% client satisfaction`).
- **Graphic Design role** dates, company name, and awards claimed in `experience/page.tsx`.
- **Freelance & project descriptions**: Verify technical stacks, dates, statuses (`completed` / `in-progress` / `planned`), and public links for all 6 projects.
- **Social Profile URLs** in `src/lib/data/site.ts` (GitHub, LinkedIn, Twitter/X, Instagram, YouTube) — confirm each resolves to your real account.
- **Contact Email**: Confirm `hello@rayenmkadmini.com` vs `@nuqyan.tn`.
- **Legal Review**: Review `privacy/page.tsx` wording before publishing.
- **Blog Feature**: `siteConfig.features.blog` is `false`; confirm whether to hide `/blog` from navigation/footer until real posts exist.

## 4. Peer Dependency Cleanup (Optional)
- `@testing-library/react@14.3.1` declares `peer react@"^18.0.0"` while the project uses `react@19.3.1`. Recommend upgrading to `@testing-library/react@^16.3.3` in the next maintenance commit so `npm install` works without `--legacy-peer-deps`.
