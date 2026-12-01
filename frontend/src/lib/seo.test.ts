import { describe, expect, it } from 'vitest'
import { SEO_BY_PATH, NOT_FOUND_SEO, BREADCRUMB_LABEL } from './seo'

// Every real route declared in App.tsx's <Routes> (excluding the "/home" and
// "/centers-of-excellence" client-side redirects, and the "*" 404 catch-all,
// which use NOT_FOUND_SEO instead).
const REAL_ROUTES = [
  '/',
  '/about',
  '/research-enablement',
  '/startups',
  '/lab-industry',
  '/for-colleges-institutions',
  '/partnerships',
  '/insights',
  '/contact',
]

describe('SEO_BY_PATH', () => {
  it.each(REAL_ROUTES)('has a title and description for %s', (path) => {
    const entry = SEO_BY_PATH[path]
    expect(entry).toBeDefined()
    expect(entry.title.length).toBeGreaterThan(0)
    expect(entry.title.length).toBeLessThanOrEqual(65)
    expect(entry.description.length).toBeGreaterThan(0)
    expect(entry.description.length).toBeLessThanOrEqual(160)
  })

  it('has no entries for routes that no longer exist', () => {
    expect(Object.keys(SEO_BY_PATH).sort()).toEqual([...REAL_ROUTES].sort())
  })

  it('every route has a unique title and a unique description', () => {
    const titles = REAL_ROUTES.map((p) => SEO_BY_PATH[p].title)
    const descriptions = REAL_ROUTES.map((p) => SEO_BY_PATH[p].description)
    expect(new Set(titles).size).toBe(REAL_ROUTES.length)
    expect(new Set(descriptions).size).toBe(REAL_ROUTES.length)
  })

  it('every non-home route has a breadcrumb label', () => {
    for (const path of REAL_ROUTES.filter((p) => p !== '/')) {
      expect(BREADCRUMB_LABEL[path]).toBeDefined()
    }
  })
})

describe('NOT_FOUND_SEO', () => {
  it('is marked noindex', () => {
    expect(NOT_FOUND_SEO.robots).toBe('noindex, follow')
  })
})
