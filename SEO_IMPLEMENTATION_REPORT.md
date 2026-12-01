# SEO Implementation Report — Trueline Research

Implements the fixes identified in `SEO_AUDIT_REPORT.md`, scoped to the
9 real routes in `frontend/src/App.tsx`. No layout, design, brand, or route
changes. Canonical host decision (apex `truelineresearch.in`) confirmed with
the site owner before implementation.

**Final production-readiness review (same day)** caught and fixed three
small issues before commit, none of which change behavior for an end user:
a wrong section cross-reference in the `DEPLOY.md` note (pointed at §9
instead of §11); `JsonLd.tsx` hardened to escape `<` in its
`JSON.stringify` output (defensive — no current schema field can contain
`</script>`, since every builder only reads static constants, but this
removes the theoretical risk for any future reuse); and an explicit
title/description uniqueness assertion added to `seo.test.ts` (36 tests now
pass, up from 35).

## Files created

| File | Purpose |
|---|---|
| `frontend/src/lib/seo.ts` | `SEO_BY_PATH` — title/description per real route, `NOT_FOUND_SEO`, `BREADCRUMB_LABEL`. |
| `frontend/src/lib/schema.ts` | JSON-LD builders: `organizationSchema`, `websiteSchema`, `localBusinessSchema`, `breadcrumbSchema`. |
| `frontend/src/components/JsonLd.tsx` | Renders one `<script type="application/ld+json">` from a plain object. |
| `frontend/src/components/HeadManager.tsx` | `HeadManager` (title/canonical/description/OG/Twitter/robots per route) + `StructuredData` (Organization/WebSite/Breadcrumb), both extracted from `App.tsx` so they're unit-testable without mounting full pages. |
| `frontend/src/lib/seo.test.ts` | Every real route has a title ≤65 chars and description ≤160 chars; route set matches; 404 is `noindex`. |
| `frontend/src/lib/schema.test.ts` | Each schema builder produces valid, serializable JSON-LD with the required fields. |
| `frontend/src/components/__tests__/HeadManager.test.tsx` | Renders `HeadManager`/`StructuredData` under `MemoryRouter` for all 9 routes + an unknown route; asserts `document.title`, canonical `href`, meta description, and which JSON-LD blocks appear. |

## Files modified

| File | Change |
|---|---|
| `frontend/index.html` | Canonical/OG/Twitter URLs → apex; added `og:locale`; corrected the static (pre-hydration / non-JS-crawler) title+description, which referenced a stale "100+ college network" / "GCC and Gulf institutions" positioning that no longer matches the site's current content. |
| `frontend/src/App.tsx` | `CanonicalManager` removed; replaced by `HeadManager` + `StructuredData`, imported from `components/HeadManager.tsx` (which now also owns the `SITE_URL` apex constant). |
| `frontend/src/pages/Contact.tsx` | Renders `localBusinessSchema()` — the only page where office data is actually visible. |
| `frontend/public/sitemap.xml` | Regenerated: all 9 real routes (added `/startups`, `/lab-industry`, `/for-colleges-institutions`; dropped the retired `/centers-of-excellence`), apex host, `<lastmod>2026-12-01</lastmod>`. |
| `frontend/public/robots.txt` | `Sitemap:` line → apex host. |
| `frontend/src/lib/content.ts` | Fixed NAP typos in `OFFICES`: "Kalipatti Privu Road" → "Pirivu", "Thirunilath" → "Thirunithura" (now matches `OFFICE_LOCATIONS`, which was already correct). |
| `frontend/src/components/Footer.tsx` | Same NAP typo fix in the hardcoded HQ address string. |
| `DEPLOY.md` | Flagged the stale `yazhl.dpdns.org` domain references; added §11 with the exact `www`→apex Nginx redirect block, marked **not yet applied** (server access needed). |
| `README.md` | Corrected the "Live at" line to the real production host. |

## SEO improvements completed

- Every real page now gets its own `<title>`, meta description, `og:*`, and
  `twitter:*` tags on client-side navigation (previously one static set for
  all 9 pages).
- `Organization` + `WebSite` JSON-LD sitewide; `BreadcrumbList` on every page
  except the homepage; `LocalBusiness` (3 offices) on `/contact`.
- Canonical host unified to the apex across `index.html`, `App.tsx`,
  `sitemap.xml`, and `robots.txt`.
- `sitemap.xml` now matches the real route list exactly.
- Fixed a real data bug: two different spellings of the same two addresses
  existed in the codebase; both now match the verified spelling.

## Technical problems fixed

See `SEO_AUDIT_REPORT.md` §1–§6. All six are addressed in-repo except the
`www`→apex server redirect (§1), which needs server access this repo
doesn't have.

## Pages optimized

All 9 real routes: `/`, `/about`, `/research-enablement`,
`/for-colleges-institutions`, `/startups`, `/lab-industry`, `/partnerships`,
`/insights`, `/contact`, plus the `*` 404 route (`NotFound`, now `noindex`).

## Schema types implemented

`Organization`, `WebSite`, `BreadcrumbList`, `LocalBusiness` (×3). Not
implemented: `Article`/`BlogPosting` (no per-article routes exist — see
audit §10), `Service` (would need a stable, agreed service taxonomy mapped
to anchors — flagged as a follow-up, not invented here).

## Sitemap / robots URLs

- Sitemap: `https://truelineresearch.in/sitemap.xml`
- Robots: `https://truelineresearch.in/robots.txt`

## Remaining issues / explicitly deferred

1. **`www`→apex 301 on the production Nginx vhost** — not applied; this repo
   has no access to the live server config. Exact snippet is in `DEPLOY.md`
   §11.
2. **Image format (WebP/AVIF)** — not done. No `cwebp`/ImageMagick/`sharp`
   available in this environment, and installing an image-conversion
   dependency is a separate decision from this SEO pass. The heaviest files
   (`office-open.jpg` 852 KB, `team-laptops.jpg` 824 KB,
   `dubai-skyline.jpg` 460 KB) are the best first candidates whenever that's
   picked up.
3. **Social-preview limitation (architectural, not a bug to "fix" here)**:
   this is a client-rendered SPA with no SSR/prerendering. Non-JS clients —
   WhatsApp/Facebook/Twitter link-unfurling bots — only ever see
   `index.html`'s static tags, for every URL, regardless of route (Google
   itself is fine, since it executes JS to index). Giving every page its
   own social-preview card would require SSR or prerendering, which is a
   much larger architectural change than this pass and wasn't attempted.
4. `Service`/`Article` schema — deferred, see above.
5. `SEO_KEYWORD_MAPPING.md`, `SEO_CONTENT_CALENDAR.md`,
   `GOOGLE_SEARCH_CONSOLE_SETUP.md`, `SEO_VALIDATION_REPORT.md` — written
   alongside this report; see each for its own scope notes.

## External integrations requiring credentials (not set up — no credentials available here)

- Google Search Console property verification + sitemap submission.
- Google Analytics 4 property + event wiring (contact-form submit,
  WhatsApp/phone/email click, proposal-request CTA).
- Bing Webmaster Tools.
- Google Tag Manager, if adopted.

See `GOOGLE_SEARCH_CONSOLE_SETUP.md` for the step-by-step checklist.
