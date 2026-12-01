# SEO Validation Report — Trueline Research

Results of checks actually executed in this session (2026-12-01). Nothing
below is marked passed without having been run. Items needing network
access to third-party tools this environment doesn't have (Lighthouse/PSI,
Google Rich Results Test, Search Console, Screaming Frog) are listed as
**not run** with the reason, not claimed as done.

## Executed

| Check | Method | Result |
|---|---|---|
| TypeScript typecheck | `npm run typecheck` (`tsc -b`) | ✅ Pass, no errors. |
| Unit/integration tests | `npm run test` (vitest) | ✅ 36/36 passed, 5 files (including the 3 new files added for this work: `seo.test.ts`, `schema.test.ts`, and `HeadManager.test.tsx`). |
| Production build | `npm run build` (`tsc -b && vite build`) | ✅ Builds clean, 1908 modules, no warnings besides an unrelated `caniuse-lite` staleness notice. |
| Unique `<title>` per route | `HeadManager.test.tsx`, rendered under `MemoryRouter` for all 9 routes | ✅ Each of the 9 titles is distinct and matches `SEO_BY_PATH`. |
| Unique meta description per route | same test | ✅ Distinct per route, each ≤160 chars (`seo.test.ts`). |
| Canonical URL per route | same test | ✅ `link[rel="canonical"]` resolves to `https://truelineresearch.in<path>` for every route. |
| `noindex` on 404 | same test | ✅ `meta[name="robots"]` = `noindex, follow` only for unknown paths; absent elsewhere. |
| JSON-LD present & valid JSON | `schema.test.ts` (`JSON.stringify` round-trip) + `HeadManager.test.tsx` (`JSON.parse` of rendered `<script>` content) | ✅ `Organization`+`WebSite` on every route; `BreadcrumbList` on every route except `/`; `LocalBusiness` ×3 only on `/contact` (checked by reading `Contact.tsx`, not by the generic test). |
| `sitemap.xml` well-formed, matches real routes | manual read-back after rewrite | ✅ 9 `<url>` entries, apex host, one `<lastmod>` each; no `/centers-of-excellence`. |
| `robots.txt` correct | manual read-back | ✅ `Allow: /`, `Sitemap:` → apex. |
| NAP string consistency | grep for the old typo'd strings across `frontend/src` | ✅ No remaining `"Kalipatti Privu Road"` or `"Thirunilath"` occurrences. |
| Live host behavior (apex vs. `www`) | `curl -I` against both hosts | Confirmed both return `200` directly with **no redirect between them** — this is the issue §1/§11 (`DEPLOY.md`) documents as not yet fixed server-side. |

## Not run (needs credentials or external tooling unavailable here)

| Check | Why not run | Who can run it |
|---|---|---|
| Lighthouse / PageSpeed Insights (LCP/INP/CLS) | No network access to PSI's API or a GUI browser instance from this session. | Run `npx lighthouse https://truelineresearch.in` or use `pagespeed.web.dev` manually; redo after any image-optimization pass. |
| Google Rich Results Test | External hosted tool, no credential/API access from here. | Paste each page's rendered HTML or live URL into `search.google.com/test/rich-results` once deployed. |
| Schema Markup Validator (schema.org validator) | Same — external hosted tool. | `validator.schema.org`, paste the JSON-LD blocks (sample payloads are in `schema.test.ts`). |
| Google Search Console (indexing status, coverage, mobile usability) | No GSC credentials. | See `GOOGLE_SEARCH_CONSOLE_SETUP.md`. |
| Screaming Frog crawl | Desktop tool, not available in this environment. | Run locally against `https://truelineresearch.in` once the `www`→apex redirect (§11) is applied, to confirm no duplicate-host crawl paths remain. |
| Mobile responsiveness / visual check in a real browser | No working browser automation session in this run (`claude-in-chrome` extension wasn't connected). | Manually load each of the 9 routes at a mobile viewport; nothing in this change touches layout/CSS, so no new risk was introduced, but it wasn't re-screenshotted. |

## Known limitation carried forward (not a failed check — an architecture constraint)

Social-preview bots (WhatsApp/Facebook/Twitter) read `index.html`'s static
tags only, since there's no SSR — see `SEO_IMPLEMENTATION_REPORT.md`
"Remaining issues" #3. This doesn't affect Google indexing (which runs JS)
but does mean every shared link currently previews with the homepage's
card regardless of which page is actually shared.
