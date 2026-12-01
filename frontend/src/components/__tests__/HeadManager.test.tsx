import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import HeadManager, { SITE_URL, StructuredData } from '../HeadManager'
import { SEO_BY_PATH, NOT_FOUND_SEO } from '../../lib/seo'

const REAL_ROUTES = Object.keys(SEO_BY_PATH)

function ldJsonBlocks() {
  return Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((el) =>
    JSON.parse(el.innerHTML),
  )
}

afterEach(() => {
  document.title = ''
  document.head.querySelectorAll('meta, link[rel="canonical"], script[type="application/ld+json"]').forEach((el) => el.remove())
})

describe('HeadManager', () => {
  it.each(REAL_ROUTES)('sets title, description and canonical for %s', async (path) => {
    const entry = SEO_BY_PATH[path]
    render(
      <MemoryRouter initialEntries={[path]}>
        <HeadManager />
      </MemoryRouter>,
    )
    // effect runs synchronously-ish under RTL's act(); re-check after a tick.
    await Promise.resolve()

    expect(document.title).toBe(entry.title)
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      entry.description,
    )
    const expectedHref = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(expectedHref)
    expect(document.querySelector('meta[name="robots"]')).toBeNull()
  })

  it('sets a noindex robots tag for an unknown route', async () => {
    render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <HeadManager />
      </MemoryRouter>,
    )
    await Promise.resolve()
    expect(document.title).toBe(NOT_FOUND_SEO.title)
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, follow',
    )
  })
})

describe('StructuredData', () => {
  it('always renders Organization + WebSite, and omits BreadcrumbList on "/"', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <StructuredData />
      </MemoryRouter>,
    )
    const blocks = ldJsonBlocks()
    expect(blocks.some((b) => b['@type'] === 'Organization')).toBe(true)
    expect(blocks.some((b) => b['@type'] === 'WebSite')).toBe(true)
    expect(blocks.some((b) => b['@type'] === 'BreadcrumbList')).toBe(false)
  })

  it('renders a BreadcrumbList on every other real route', () => {
    for (const path of REAL_ROUTES.filter((p) => p !== '/')) {
      document.head.querySelectorAll('script[type="application/ld+json"]').forEach((el) => el.remove())
      render(
        <MemoryRouter initialEntries={[path]}>
          <StructuredData />
        </MemoryRouter>,
      )
      const blocks = ldJsonBlocks()
      expect(blocks.some((b) => b['@type'] === 'BreadcrumbList')).toBe(true)
    }
  })
})
