# SEO Keyword Mapping — Trueline Research

Maps the keyword themes from the brief to the **9 real pages** (and their
real `#anchor` sections, from `frontend/src/lib/content.ts`'s `NAV`) — not
invented new routes. No search-volume or keyword-difficulty numbers are
included anywhere below: none were measured, and the brief explicitly asked
not to assume them. Titles/descriptions quoted here are exactly what's now
live in `frontend/src/lib/seo.ts` — this file explains the keyword
reasoning behind that copy, it doesn't duplicate or re-decide it.

## `/` — Homepage

- **Search intent:** navigational/informational — "who is Trueline Research."
- **Primary keyword:** research consultancy in India
- **Secondary keywords:** research and development company, multidisciplinary research services, scientific research consultancy
- **Long-tail:** multidisciplinary research and product development company in India
- **Title:** "Trueline Research — Research, Innovation & Product Development"
- **Description:** "Trueline Research enables scholars, builds Centers of Excellence in colleges, and partners with institutions across India — turning research into talent and IP."

## `/about` — About Us

- **Search intent:** informational/trust — "is this a real, credible company."
- **Primary keyword:** Trueline Research company
- **Secondary keywords:** research enablement company India, ethical research consultancy
- **Long-tail:** research consultancy that doesn't ghostwrite theses
- **Title:** "About Us | Trueline Research"
- **Description:** "We move serious biomedical research out of the commoditized PhD-help category — making South India a place where research gets done, published and partnered."

## `/research-enablement` — Research Enablement

The real anchors here (`#phd`, `#biostats`, `#bioinformatics`, `#reviews`,
`#grants`, `#training`, `#manuscript`) map directly to the brief's
"ACADEMIC RESEARCH" theme — this is the one page carrying most of that
theme's keyword weight.

- **Search intent:** transactional/informational — scholars and faculty looking for a specific capability.
- **Primary keyword:** research methodology support
- **Secondary keywords:** biostatistics services, bioinformatics research support, systematic review assistance, research data analysis
- **Long-tail:** PhD thesis mentoring and methodology support in Tamil Nadu; biostatistics consulting for clinical research
- **Anchor-level targeting:** `#biostats` → "biostatistics services", `#bioinformatics` → "bioinformatics research support", `#reviews` → "systematic review assistance", `#grants` → "research funding support ICMR DBT DST SERB", `#manuscript` → "manuscript publication readiness"
- **Title:** "Research Enablement Services | Trueline Research"
- **Description:** "Research methodology, biostatistics, bioinformatics and data analysis that build stronger researchers — from research question to publication and IP."

## `/for-colleges-institutions` — Centers of Excellence

Carries the brief's "INSTITUTIONAL SERVICES" theme.

- **Search intent:** transactional — a college/institution decision-maker evaluating a partner.
- **Primary keyword:** research centre development for colleges
- **Secondary keywords:** Centre of Excellence in colleges, institutional research development, faculty development programmes
- **Long-tail:** how to build a Centre of Excellence inside an engineering college; AICTE IDEA Lab / DST-FIST funded research lab setup
- **Anchor-level targeting:** `#labs-coe` → "co-branded research lab on campus", `#faculty` → "faculty development programmes", `#funding` → "AICTE DST PM-USHA research funding", `#ip` → "institutional IP commercialization"
- **Title:** "Centers of Excellence for Colleges | Trueline Research"
- **Description:** "Build multidisciplinary research and innovation ecosystems inside your campus — co-branded Centers of Excellence funded through national grant schemes."

## `/lab-industry` — Lab & Industry

- **Search intent:** transactional — an industry/lab partner looking for applied research capability.
- **Primary keyword:** industry academia collaboration
- **Secondary keywords:** applied research partnership, research capability building for labs
- **Long-tail:** pharma biotech medtech research collaboration India
- **Title:** "Industry–Academia Collaboration | Trueline Research"
- **Description:** "Applied research and innovation partnerships that connect labs, industry and researchers — building research capability into IP and real-world impact."

## `/startups` — Startups

Carries the brief's "INNOVATION AND TECHNOLOGY" theme (startup side).

- **Search intent:** transactional — a founder/innovator looking for product-development support.
- **Primary keyword:** startup innovation support
- **Secondary keywords:** research to product development, idea to product company India
- **Long-tail:** turn research into a startup product with IP protection
- **Title:** "Startup & Innovation Support | Trueline Research"
- **Description:** "Turn research, innovation and intellectual property into scalable products and ventures — from validated idea to growing venture."

## `/partnerships` — Partnerships

Carries the remainder of "INNOVATION AND TECHNOLOGY" (IP/patent consulting
side, via `#ip`) plus "INSTITUTIONAL SERVICES" (industry–academia, via
`#industry`).

- **Search intent:** transactional — an institution or company evaluating a formal partnership/licensing track.
- **Primary keyword:** research partnerships India
- **Secondary keywords:** academic industry collaboration, intellectual property consulting, patent consulting services
- **Long-tail:** joint research and IP licensing partnership with a college network
- **Anchor-level targeting:** `#ip` → "patent and IPR consulting", `#academic` → "academic research partnerships", `#industry` → "industry collaboration pharma biotech medtech"
- **Title:** "Research Partnerships | Trueline Research"
- **Description:** "Multidisciplinary partnerships connecting academia, industry and startups — turning research into intellectual property, products and real-world impact."

## `/insights` — Insights & Resources

- **Search intent:** informational — top-of-funnel research/content discovery.
- **Primary keyword:** research insights and resources
- **Secondary keywords:** research methodology articles, intellectual property guides
- **Long-tail:** see `SEO_CONTENT_CALENDAR.md` for article-level long-tail targets.
- **Title:** "Insights & Resources | Trueline Research"
- **Description:** "Insights on research methodology, biostatistics, intellectual property, startup creation and product development for researchers and institutions."

## `/contact` — Contact Us

Carries the brief's "LOCAL SEO" theme — this is the one page where the
verified office addresses are actually rendered, so it's also the only page
`LocalBusiness` schema is attached to (see `SEO_IMPLEMENTATION_REPORT.md`).

- **Search intent:** transactional/local — someone ready to reach out, often with a location qualifier.
- **Primary keyword:** research consultancy in Salem
- **Secondary keywords:** research consultancy in Tamil Nadu, research consultancy in Kerala, research consultancy in Ernakulam
- **Long-tail:** research and development company in Salem Tamil Nadu; research support services near Sona College of Technology Salem
- **Note:** "Research consultancy in Coimbatore" and "Research consultancy in Chennai" (from the brief's local-SEO list) are **not** targeted here — Trueline Research has no verified office in either city (only Salem HQ, Salem branch, and Ernakulam per `OFFICE_LOCATIONS`), and claiming a local presence there without one would be a NAP-accuracy and local-SEO-guideline risk, not a benefit. If a Coimbatore/Chennai presence becomes real, add it to `OFFICE_LOCATIONS`/`LocalBusiness` schema then.
- **Title:** "Contact Us | Trueline Research"
- **Description:** "Get in touch with Trueline Research — offices in Salem and Ernakulam. Book a consultation, request a proposal, or start a partnership."
