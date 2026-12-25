# DEPENDENCY COMPATIBILITY REPORT — React 19 & Next.js 16

| Package | Version | React 19 Compatible | Notes |
|---|---|---|---|
| `next` | `16.5.3` | Yes | Turbopack + `src/proxy.ts` |
| `react` / `react-dom` | `19.3.1` | Yes | Core runtime |
| `next-intl` | `4.17.4` | Yes | Official plugin + `setRequestLocale` |
| `framer-motion` | `11.18.2` | Yes | `peerOptional react@"^18 || ^19"` |
| `lucide-react` | `0.460.0` | Yes | `peer react@"^16.5.1 || ^17 || ^18 || ^19"` |
| `react-hook-form` | `7.94.0` | Yes | Compatible with React 19 |
| `@hookform/resolvers` | `^5.9.2` | Yes | Compatible with Zod v4 |
| `zod` | `^4.6.7` | N/A | Clears `GHSA-mrhx-c7xc-m3w5` (0 prod advisories) |
| `@testing-library/react` | **`16.3.3`** | **Yes** | Upgraded from `14.3.1` to fix Vercel `ERESOLVE` |
| `@testing-library/dom` | **`10.4.2`** | **Yes** | Explicit peer for `@testing-library/react@16` |
| `@testing-library/jest-dom` | `6.9.1` | Yes | No React peer conflict |
| `vitest` | `1.6.1` | Yes | All 3 test suites (10/10 tests) pass |
| `@playwright/test` | `^1.40.0` | N/A | All 7 E2E tests pass |

## Non-Blocking Transitive Warnings
- `eslint-config-next@16.5.3` bundles plugins declaring `peer eslint@"^9"` while root uses `eslint@10.17.0`. Does not fail `npm ci` or `npm run lint`. Track upstream updates.
