# VERCEL INSTALL FAILURE REPORT — React 19 Peer Conflict

**Branch**: `fix/vercel-react19-deps`
**Status**: **Locally fixed & verified (`npm ci` exit 0)** — pending owner-approved commit/push and live Vercel Preview verification.

## Root Cause
Vercel runs strict `npm install` without `--legacy-peer-deps`.
- Installed **`react@19.3.1`** and **`react-dom@19.3.1`**.
- Installed **`@testing-library/react@14.3.1`** (devDependency), which declares `peer react@"^18.0.0"`.
- Result: `npm error ERESOLVE` during install (`invalid: react@19.3.1 from node_modules/@testing-library/react`).

## Exact Package Versions (Before → After)
| Package | Before | After |
|---|---|---|
| `react` | `19.3.1` | `19.3.1` (unchanged) |
| `react-dom` | `19.3.1` | `19.3.1` (unchanged) |
| `@testing-library/react` | `14.3.1` (`peer react@^18`) | **`16.3.3`** (`peer react@^18 || ^19`) |
| `@testing-library/dom` | (transitive) | **`10.4.2`** (direct devDep) |
| `@testing-library/jest-dom` | `6.9.1` | `6.9.1` (compatible) |
| `vitest` | `1.6.1` | `1.6.1` (compatible) |

## Fix Applied
```bash
npm install -D @testing-library/react@^16.3.3 @testing-library/dom@^10.0.0 --no-audit --no-fund
npm ci --no-audit --no-fund
```
- No `--force`.
- No `--legacy-peer-deps`.
- No `.npmrc` overrides.
- `npm ci` exited **`0`** (571 packages added).
- `npm ls react react-dom @testing-library/react @testing-library/dom @testing-library/jest-dom vitest` exited **`0`** with zero `ELSPROBLEMS`.

## Remaining Non-Blocking Warnings
- Transitive peer warnings inside `eslint-config-next@16.5.3` (`eslint-plugin-import@2.32.0`, `eslint-plugin-jsx-a11y@6.10.2`, `eslint-plugin-react@7.37.5` declare `peer eslint <= 9`, while root uses `eslint@10.17.0`). npm overrides them safely and both `npm ci` and `npm run lint` exit `0`.
- `husky install` deprecation notice and `whatwg-encoding@3.1.1` deprecation notice (dev-only).
