import { describe, expect, it } from 'vitest'
import { breadcrumbSchema, localBusinessSchema, organizationSchema, websiteSchema } from './schema'

describe('organizationSchema', () => {
  it('produces a valid, JSON-serializable Organization node', () => {
    const data = organizationSchema()
    expect(() => JSON.stringify(data)).not.toThrow()
    expect(data['@type']).toBe('Organization')
    expect(data['@id']).toBe('https://truelineresearch.in/#organization')
    expect(data.sameAs.length).toBeGreaterThan(0)
  })
})

describe('websiteSchema', () => {
  it('references the Organization @id as publisher', () => {
    const data = websiteSchema()
    expect(data['@type']).toBe('WebSite')
    expect(data.publisher['@id']).toBe('https://truelineresearch.in/#organization')
  })
})

describe('localBusinessSchema', () => {
  it('returns one LocalBusiness node per office with a complete PostalAddress', () => {
    const offices = localBusinessSchema()
    expect(offices.length).toBe(3)
    for (const office of offices) {
      expect(office['@type']).toBe('LocalBusiness')
      expect(office.address['@type']).toBe('PostalAddress')
      expect(office.address.addressCountry).toBe('IN')
      expect(office.address.postalCode).toMatch(/^\d{6}$/)
      expect(office.parentOrganization['@id']).toBe('https://truelineresearch.in/#organization')
    }
  })
})

describe('breadcrumbSchema', () => {
  it('returns null for the homepage', () => {
    expect(breadcrumbSchema('/')).toBeNull()
  })

  it('returns a two-item BreadcrumbList for a real inner route', () => {
    const data = breadcrumbSchema('/about')
    expect(data).not.toBeNull()
    expect(data!['@type']).toBe('BreadcrumbList')
    expect(data!.itemListElement).toHaveLength(2)
    expect(data!.itemListElement[1].name).toBe('About')
  })

  it('returns null for an unknown path', () => {
    expect(breadcrumbSchema('/does-not-exist')).toBeNull()
  })
})
