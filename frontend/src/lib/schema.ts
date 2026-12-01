// ──────────────────────────────────────────────────────────────────────────
// JSON-LD builders. Plain objects only (no schema-dtd dependency) — rendered
// via <JsonLd data={...} />. @id values tie every node back to one
// Organization identity so Google treats them as the same entity.
// ──────────────────────────────────────────────────────────────────────────

import { BRAND, CONTACT_INFO, OFFICE_LOCATIONS } from './content'
import { BREADCRUMB_LABEL } from './seo'

const SITE_URL = 'https://truelineresearch.in'
const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

// Same three profiles already linked from Footer.tsx.
const SOCIAL_LINKS = [
  'https://www.linkedin.com/company/trueline-research-private-limited/posts/?feedView=all',
  'https://www.instagram.com/trueline_research?igsh=eXR1bG1ndDJlY3B3',
  'https://www.facebook.com/share/1D443RvQLC/?mibextid=wwXIfr',
]

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BRAND.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.png`,
    email: CONTACT_INFO.email,
    sameAs: SOCIAL_LINKS,
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: BRAND.name,
    url: `${SITE_URL}/`,
    publisher: { '@id': ORG_ID },
  }
}

// Structured fields given explicitly per office (rather than parsed from the
// free-text address) since there are only three and parsing a one-line
// address string reliably into PostalAddress parts is error-prone.
const LOCAL_BUSINESS_FIELDS = [
  { addressLocality: 'Sankari, Salem', addressRegion: 'Tamil Nadu', postalCode: '637103' },
  { addressLocality: 'Salem', addressRegion: 'Tamil Nadu', postalCode: '636005' },
  { addressLocality: 'Ernakulam', addressRegion: 'Kerala', postalCode: '682039' },
]

export function localBusinessSchema() {
  return OFFICE_LOCATIONS.map((office, i) => {
    const fields = LOCAL_BUSINESS_FIELDS[i]
    return {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#office-${i}`,
      name: office.title.trim(),
      url: `${SITE_URL}/contact`,
      parentOrganization: { '@id': ORG_ID },
      address: {
        '@type': 'PostalAddress',
        streetAddress: office.address,
        addressLocality: fields.addressLocality,
        addressRegion: fields.addressRegion,
        postalCode: fields.postalCode,
        addressCountry: 'IN',
      },
    }
  })
}

export function breadcrumbSchema(pathname: string) {
  const clean = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  const label = BREADCRUMB_LABEL[clean]
  if (!label) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: label, item: `${SITE_URL}${clean}` },
    ],
  }
}
