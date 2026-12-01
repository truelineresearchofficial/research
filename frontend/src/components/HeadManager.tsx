import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import JsonLd from './JsonLd'
import { breadcrumbSchema, organizationSchema, websiteSchema } from '../lib/schema'
import { DEFAULT_OG_IMAGE, NOT_FOUND_SEO, SEO_BY_PATH } from '../lib/seo'

// Production origin Google indexes. Canonical URLs must always point here so the
// homepage resolves to "https://truelineresearch.in/" — never "/home" or the www host.
export const SITE_URL = 'https://truelineresearch.in'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

// Keeps <title>, <link rel="canonical">, meta description and OG/Twitter tags
// (plus, on the 404 page only, a noindex robots directive) in sync with the
// current route on every client-side navigation. Each path maps to exactly
// one set of tags — via SEO_BY_PATH — preventing duplicate-title/description
// warnings and a stale /home or the www host ever being indexed as a
// separate page.
export default function HeadManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    // normalise: strip a trailing slash except for the root path
    const clean = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
    const href = clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean}`
    const entry = SEO_BY_PATH[clean] ?? NOT_FOUND_SEO

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = href

    document.title = entry.title
    upsertMeta('name', 'description', entry.description)
    upsertMeta('property', 'og:title', entry.title)
    upsertMeta('property', 'og:description', entry.description)
    upsertMeta('property', 'og:url', href)
    upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE)
    upsertMeta('name', 'twitter:title', entry.title)
    upsertMeta('name', 'twitter:description', entry.description)
    upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE)

    const robotsEl = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (entry.robots) {
      upsertMeta('name', 'robots', entry.robots)
    } else {
      robotsEl?.remove()
    }
  }, [pathname])
  return null
}

// Organization + WebSite are a fixed, sitewide identity — mounted once per
// render. BreadcrumbList is route-dependent (omitted, i.e. null, on "/").
export function StructuredData() {
  const { pathname } = useLocation()
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <JsonLd data={breadcrumbSchema(pathname)} />
    </>
  )
}
