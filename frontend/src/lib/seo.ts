// ──────────────────────────────────────────────────────────────────────────
// Per-route SEO metadata — the single place that maps a real App.tsx route
// to its <title>/description. HeadManager (in App.tsx) reads this on every
// navigation. Content is drawn from each page's existing hero copy, not
// invented. Add an entry here whenever a route is added to App.tsx.
// ──────────────────────────────────────────────────────────────────────────

export type SeoEntry = {
  title: string
  description: string
  /** Only set for pages that must not be indexed (e.g. the 404 page). */
  robots?: string
}

export const DEFAULT_OG_IMAGE = 'https://truelineresearch.in/images/dna-helix.jpg'

export const SEO_BY_PATH: Record<string, SeoEntry> = {
  '/': {
    title: 'Trueline Research — Research, Innovation & Product Development',
    description:
      'Trueline Research enables scholars, builds Centers of Excellence in colleges, and partners with institutions across India — turning research into talent and IP.',
  },
  '/about': {
    title: 'About Us | Trueline Research',
    description:
      'We move serious biomedical research out of the commoditized PhD-help category — making South India a place where research gets done, published and partnered.',
  },
  '/research-enablement': {
    title: 'Research Enablement Services | Trueline Research',
    description:
      'Research methodology, biostatistics, bioinformatics and data analysis that build stronger researchers — from research question to publication and IP.',
  },
  '/for-colleges-institutions': {
    title: 'Centers of Excellence for Colleges | Trueline Research',
    description:
      'Build multidisciplinary research and innovation ecosystems inside your campus — co-branded Centers of Excellence funded through national grant schemes.',
  },
  '/startups': {
    title: 'Startup & Innovation Support | Trueline Research',
    description:
      'Turn research, innovation and intellectual property into scalable products and ventures — from validated idea to growing venture.',
  },
  '/lab-industry': {
    title: 'Industry–Academia Collaboration | Trueline Research',
    description:
      'Applied research and innovation partnerships that connect labs, industry and researchers — building research capability into IP and real-world impact.',
  },
  '/partnerships': {
    title: 'Research Partnerships | Trueline Research',
    description:
      'Multidisciplinary partnerships connecting academia, industry and startups — turning research into intellectual property, products and real-world impact.',
  },
  '/insights': {
    title: 'Insights & Resources | Trueline Research',
    description:
      'Insights on research methodology, biostatistics, intellectual property, startup creation and product development for researchers and institutions.',
  },
  '/contact': {
    title: 'Contact Us | Trueline Research',
    description:
      'Get in touch with Trueline Research — offices in Salem and Ernakulam. Book a consultation, request a proposal, or start a partnership.',
  },
}

export const NOT_FOUND_SEO: SeoEntry = {
  title: 'Page Not Found | Trueline Research',
  description: 'The page you’re looking for doesn’t exist or has moved.',
  robots: 'noindex, follow',
}

// Human-readable labels for BreadcrumbList generation — kept separate from
// SEO_BY_PATH's <title> (which includes the "| Trueline Research" suffix
// and isn't the right label for a breadcrumb crumb).
export const BREADCRUMB_LABEL: Record<string, string> = {
  '/about': 'About',
  '/research-enablement': 'Research Enablement',
  '/for-colleges-institutions': 'Colleges & Institutions',
  '/startups': 'Startups',
  '/lab-industry': 'Lab & Industry',
  '/partnerships': 'Partnerships',
  '/insights': 'Insights',
  '/contact': 'Contact',
}
