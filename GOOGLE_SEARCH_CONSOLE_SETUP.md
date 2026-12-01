# Google Search Console / Analytics Setup Checklist — Trueline Research

Nothing in this file has been executed — there are no Search Console, GA4,
or Bing Webmaster credentials available in this environment. This is a
checklist for whoever holds (or will create) those accounts. Nothing here
should be read as "already connected."

## 1. Decide the property before verifying anything

Verify the **domain-level property** `truelineresearch.in` in Search
Console (not a URL-prefix property for `https://www.truelineresearch.in/`
or `https://truelineresearch.in/` individually) — a domain property
automatically covers `http`/`https` and both the apex and `www` host, which
matters here specifically because §1 of `SEO_AUDIT_REPORT.md` found both
hosts currently serving directly with no redirect between them. Domain
verification is done via a DNS TXT record, not a file upload — ask
whoever manages the `truelineresearch.in` DNS zone to add it.

## 2. Google Search Console

- [ ] Add property → Domain → `truelineresearch.in` → add the TXT record
      GSC gives you to the DNS zone → verify.
- [ ] Submit sitemap: `https://truelineresearch.in/sitemap.xml`.
- [ ] Once the `www`→apex redirect (`DEPLOY.md` §11) is applied
      server-side, use **URL Inspection** on 2–3 `www` URLs to confirm they
      now redirect and aren't separately indexed; request re-indexing on
      the canonical apex URLs if needed.
- [ ] Check **Coverage** / **Pages** after the first crawl for any
      "Duplicate without user-selected canonical" warnings — if `www` was
      already indexed before the redirect went in, this is where it'll
      show up, and it should self-resolve over a few weeks once GSC
      re-crawls.
- [ ] Check **Mobile Usability** — nothing in this pass changed layout, so
      no regression is expected, but it's worth a first baseline reading.

## 3. Google Analytics 4

- [ ] Create a GA4 property for `truelineresearch.in` (if one doesn't
      already exist) and get the Measurement ID (`G-XXXXXXX`).
- [ ] Add the GA4 tag. There's no analytics snippet in `frontend/index.html`
      today — adding one is a separate, explicit decision (new third-party
      script = new page-weight/privacy consideration) and wasn't done as
      part of this SEO pass.
- [ ] Event tracking to wire up once GA4 is added (per the original brief),
      avoiding duplicate events:
  - Contact-form submission — the existing `submitForm` helper
    (`frontend/src/lib/submit.ts`) already fires per form `id`
    (`scholar`/`college`/`institution`) on `/contact`; the natural hook is
    a GA4 event fired on the same success path, once, after the API call
    resolves — not on every keystroke/field blur.
  - Newsletter submission on `/insights` (same `submit.ts` helper,
    `form_type: 'newsletter'`).
  - Outbound clicks already rendered on the site: email (`mailto:` links in
    `Footer.tsx`/`About.tsx`), phone numbers (`About.tsx`), WhatsApp
    (`About.tsx`), and the external Trueline Group links (`GROUP_LINKS` in
    `content.ts`) — GA4's **Enhanced measurement** "outbound clicks" covers
    most of these automatically once enabled, without custom event code.

## 4. Google Tag Manager (optional)

Only worth adding if more than one tag (GA4 + something else, e.g. a future
ads pixel) is planned — for GA4 alone, the direct gtag.js snippet is
simpler and avoids an extra script execution hop. Not set up here either
way.

## 5. Bing Webmaster Tools

- [ ] Bing supports importing a verified GSC property directly (no separate
      DNS TXT record needed) — use that path once GSC verification (§1-2)
      is done.
- [ ] Submit the same sitemap URL: `https://truelineresearch.in/sitemap.xml`.

## 6. After the server-side redirect (`DEPLOY.md` §11) ships

- [ ] Re-run `curl -sI https://www.truelineresearch.in/` and confirm a
      `301` to `https://truelineresearch.in/`.
- [ ] Re-submit the sitemap in GSC (not required, but triggers a fresh
      crawl sooner than waiting for the schedule).
