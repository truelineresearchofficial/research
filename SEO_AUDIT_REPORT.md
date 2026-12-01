# SEO Audit Report — Trueline Research (truelineresearch.in)

Audited: 2026-12-01. Scope: the live production site (confirmed served from this
repo — `sitemap.xml` and homepage `<title>` fetched live match this codebase
byte-for-byte) plus the `frontend/` source tree. No design, layout, or content
changes were made while producing this report.

## 0. Stack & real route inventory

- Vite + React 18 + TypeScript, client-side rendered SPA, `react-router-dom`
  v6 (`BrowserRouter`). No SSR/SSG — all HTML is generated client-side from a
  single `frontend/index.html` shell.
- Static hosting: Nginx container (`frontend/nginx/default.conf`) with
  SPA fallback (`try_files $uri $uri/ /index.html`) behind a host Nginx that
  terminates TLS and proxies `/api/*`.
- **Actual public routes** (from `frontend/src/App.tsx`) — 9 pages, not 22:
  `/`, `/about`, `/research-enablement`, `/for-colleges-institutions`,
  `/startups`, `/lab-industry`, `/partnerships`, `/insights`, `/contact`,
  plus `*` → `NotFound`. `/home` and `/centers-of-excellence` are
  client-side `<Navigate>` redirects to `/` and `/for-colleges-institutions`.
  Topics like Biostatistics, Bioinformatics, Systematic Reviews, Grant
  Writing, IPR, Patents, AI/Product Development, Startup Support are real
  content **sections** (often with their own `#anchor`) inside these 9 pages,
  not separate routes — e.g. `/research-enablement#biostats`,
  `/for-colleges-institutions#ip`. Per-page optimization below is scoped to
  these 9 real pages and their anchor sections, not invented new URLs.

## 1. Critical — canonical host is inconsistent and unenforced

- `frontend/index.html`, `frontend/src/App.tsx` (`CanonicalManager`),
  `frontend/public/sitemap.xml`, and `frontend/public/robots.txt` all declare
  `https://www.truelineresearch.in` as canonical.
- But `frontend/src/lib/content.ts` (`GROUP_LINKS`) and `Footer.tsx` link out
  to the bare apex `https://truelineresearch.in/` as "Trueline Research" —
  i.e. the site's own outbound links disagree with its own canonical tag.
- **Confirmed live** (curl, this session): both
  `https://truelineresearch.in/` and `https://www.truelineresearch.in/`
  return `200` directly — **there is no server-side redirect between them.**
  `http://` → `https://` on the apex does 301 correctly.
- Net effect: Google can crawl and index both hosts as separate, competing
  URLs, splitting ranking signals, while the in-page canonical tag only
  partially mitigates it (it doesn't stop the `www` host from being crawled
  and served directly).
- Decision (confirmed with site owner): **apex `truelineresearch.in` is
  canonical** — matches `GROUP_LINKS`/footer and the business's own
  "official website" reference. Fix requires two layers:
  1. In-repo: canonical tag, sitemap, robots, OG/Twitter URLs → apex.
  2. **Server-side, outside this repo**: the host Nginx vhost (documented in
     `DEPLOY.md`, lives on the Contabo box, not checked into git) needs a
     `www` → apex `301`. This cannot be applied from the repository alone.

## 2. Critical — no per-page metadata (title/description/OG/canonical content)

- `index.html` has exactly **one** static `<title>`, meta description, and
  OG/Twitter block, shared by all 9 routes. Because this is a CSR SPA with no
  SSR, every page — Home, About, Research Enablement, For Colleges, Startups,
  Lab/Industry, Partnerships, Insights, Contact — serves the **identical**
  title and description in `<head>` at the HTML level.
- `CanonicalManager` in `App.tsx` already proves the pattern works (it
  rewrites `<link rel="canonical">` per route on navigation) — but no
  equivalent exists for `<title>`, meta description, or OG/Twitter tags.
- Impact: duplicate-title/duplicate-description warnings in Search Console,
  wrong snippet text in search results for every non-home page, identical
  (and homepage-specific) link previews when any inner page is shared on
  social/WhatsApp.

## 3. High — no structured data (JSON-LD) anywhere

- No `application/ld+json` found anywhere in `frontend/src`. Zero schema
  markup: no `Organization`, no `WebSite`, no `LocalBusiness`, no
  `BreadcrumbList`, no `Service`. This is a real gap given the business has
  three verifiable physical offices (`OFFICE_LOCATIONS` in `content.ts`) and
  a clear corporate identity (`BRAND`) that are currently invisible to
  Google's knowledge-graph/rich-result systems.

## 4. High — sitemap.xml is stale and incomplete

Current `frontend/public/sitemap.xml` lists 7 URLs. Comparing against the
real routes in `App.tsx`:

| Missing from sitemap | Status |
|---|---|
| `/startups` | live route, not listed |
| `/lab-industry` | live route, not listed |
| `/for-colleges-institutions` | live route, not listed |
| `/centers-of-excellence` | **listed, but this URL now 301s via client redirect to `/for-colleges-institutions` — should not be in the sitemap** |

All entries also use `www`, which per §1 should move to apex. No `<lastmod>`
on any entry.

## 5. Medium — robots.txt

```
User-agent: *
Allow: /

Sitemap: https://www.truelineresearch.in/sitemap.xml
```
Functionally fine (nothing wrongly blocked) but the Sitemap URL uses `www`
and needs to move to apex alongside the fix in §1/§4. No private/utility
routes exist in the frontend to disallow — this file is otherwise correct.

## 6. Medium — NAP (name/address/phone) inconsistency inside the codebase itself

`frontend/src/lib/content.ts` has **two different office-address data
structures that disagree with each other**:
- `OFFICES` (older, used for plain-text rendering): `"Kalipatti Privu Road"`
  and `"Thirunilath Housing Colony"`.
- `OFFICE_LOCATIONS` (newer, used for the Contact page's map cards):
  `"Kalipatti Pirivu Road"` and `"Thirunithura Housing Colony"`.
- `Footer.tsx` independently hardcodes a third copy of the HQ address using
  the old (incorrect) `"Kalipatti Privu Road"` spelling.

The verified-correct spelling (confirmed against the business's own address
records) is **Pirivu** / **Thirunithura** — matching `OFFICE_LOCATIONS`. The
`OFFICES` array and `Footer.tsx` have the typo. This matters for SEO because
inconsistent NAP data across a site (and vs. Google Business Profile) is a
known local-SEO ranking signal — Google treats address-string consistency as
a trust signal for `LocalBusiness` entities.

## 7. Low/positive — things already in good shape (do not need fixing)

- **Heading structure**: every page renders exactly one `<h1>` (via the
  shared `PageHero` component, or inline on `Home`/`Contact`/`NotFound`), with
  `<h2>`/`<h3>` used consistently below it. No heading-hierarchy violations
  found.
- **Image alt text**: `frontend/src/lib/images.ts` centralizes a typed
  `Img = { src, alt }` registry with genuinely descriptive, non-generic alt
  text for every photo, consumed everywhere via the `Figure` component.
  Decorative background images correctly use `alt=""`. This is already
  aligned with WCAG + image-SEO best practice.
- **Lazy loading**: `Figure.tsx` sets `loading="lazy"` by default and
  `decoding="async"`, with an explicit `eager` prop used for above-the-fold
  hero imagery. Aspect-ratio classes reserve layout space before the image
  loads, which prevents CLS from images.
- **Mobile viewport**: correct `<meta name="viewport">` present.
- **Canonical-tag mechanism**: the per-route rewrite pattern in
  `CanonicalManager` is a solid foundation to extend to title/description
  (see §2) — it just needs its target host corrected (§1) and siblings added
  for title/meta.
- **301 for legacy URLs**: `/home` → `/` and `/centers-of-excellence` → the
  new page are both handled (client-side `<Navigate>` + an Nginx-level 301
  for `/home` specifically). No broken internal links found in `NAV`,
  `UTILITY_LINKS`, `COLS` (Footer), or page content.

## 8. Medium — image weight / format

`frontend/public/images/*.jpg` are all JPEG, several over 250 KB
(`office-open.jpg` 852 KB, `team-laptops.jpg` 824 KB, `dubai-skyline.jpg`
460 KB). No WebP/AVIF variants, no responsive `srcset`. Given these feed
hero/card imagery across every page, this is a real, boundable LCP
opportunity — converting to WebP (keeping the original JPEGs as the
`<picture>` fallback, per the "don't remove existing images" constraint)
should meaningfully cut transferred bytes without any visual or code-API
change for callers.

## 9. Documentation drift (not a site bug, but worth fixing)

`README.md` and `DEPLOY.md` both still describe the production domain as
`truelineresearch.yazhl.dpdns.org` (the original dpdns subdomain used before
`truelineresearch.in` went live) and show an Nginx vhost for that old host.
The live site has clearly moved to `truelineresearch.in` without these docs
being updated — low risk to users, but misleading for anyone following
`DEPLOY.md` to reproduce the server config (e.g. for the `www`→apex redirect
in §1, which has to be added to a vhost that no longer matches what's
documented).

## 10. Out of scope for this audit (flagging, not fixing)

- **Blog/article routes**: `/insights` is a single page with static teaser
  cards (`ARTICLES` in `content.ts`), not individual article routes. There
  is no CMS and no per-article URL to apply `BlogPosting`/`Article` schema
  or per-article metadata to. Building one is a scope decision, not a bug —
  flagged for the implementation plan rather than assumed.
- **Core Web Vitals field data, Lighthouse/PSI scores, GSC/GA4 state**: this
  audit covers what's verifiable by reading the code and fetching the live
  HTML/sitemap; it does not include authenticated Search Console data,
  Lighthouse runs, or GA4 — those need either credentials or a browser
  session and are tracked separately as external integrations.

## Priority summary for implementation

1. Canonical host fix (apex) — in-repo parts (§1), flag the server-side vhost
   redirect as an external action.
2. Per-page `<title>`/description/OG/Twitter via a route-aware head manager,
   mirroring the existing `CanonicalManager` pattern (§2).
3. JSON-LD: `Organization` + `WebSite` sitewide, `LocalBusiness` (3 offices),
   `BreadcrumbList` per page (§3).
4. Sitemap regeneration — correct 9 routes, apex host, `lastmod` (§4).
5. robots.txt host fix (§5).
6. NAP typo fix — align `OFFICES`/`Footer.tsx` to the verified
   Pirivu/Thirunithura spelling already used in `OFFICE_LOCATIONS` (§6).
7. Image format/weight pass — WebP variants for the heaviest JPEGs (§8).
8. Update stale domain references in `README.md`/`DEPLOY.md` (§9).
