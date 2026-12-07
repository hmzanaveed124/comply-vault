import { describe, expect, it } from 'vitest'
import { NextRequest } from 'next/server'
import { middleware } from '../middleware'

const sharedPages = [
  '/about',
  '/ria-compliance-software',
  '/sample-audit-pack',
  '/contact',
  '/privacy',
  '/terms',
  '/features',
]

describe('shared marketing routes', () => {
  it.each(sharedPages)('repairs old UK links to %s without a redirect loop', (path) => {
    const headers = { 'x-vercel-ip-country': 'GB', cookie: 'cv_market=uk' }
    const response = middleware(new NextRequest(`https://complyvault.co/uk${path}?source=footer`, { headers }))
    expect(response.status).toBe(308)
    expect(response.headers.get('location')).toBe(`https://complyvault.co${path}?source=footer`)

    const destination = middleware(new NextRequest(response.headers.get('location')!, { headers }))
    expect(destination.headers.get('location')).toBeNull()
    expect(destination.status).toBe(200)
  })

  it.each(sharedPages.filter(path => path !== '/ria-compliance-software'))('keeps explicit UK market requests on the shared %s page', (path) => {
    const response = middleware(new NextRequest(`https://complyvault.co${path}?market=uk`))
    expect(response.headers.get('location')).toBe(`https://complyvault.co${path}`)
  })

  it.each(['/', '/pricing', '/ria-compliance-software', '/uk', '/uk/pricing', '/uk/fca-compliance-software'])('keeps %s accessible regardless of location or old market cookie', (path) => {
    for (const countryHeader of ['x-vercel-ip-country', 'cf-ipcountry', 'x-country-code', 'cloudfront-viewer-country']) {
      const response = middleware(new NextRequest(`https://www.complyvault.co${path}`, {
        headers: { [countryHeader]: 'GB', cookie: 'cv_market=uk' },
      }))
      expect(response.headers.get('location')).toBeNull()
      expect(response.status).toBe(200)
    }
  })

  it.each([
    ['/', 'uk', '/uk'],
    ['/uk', 'us', '/'],
    ['/pricing', 'uk', '/uk/pricing'],
    ['/uk/pricing', 'us', '/pricing'],
    ['/ria-compliance-software', 'uk', '/uk/fca-compliance-software'],
    ['/uk/fca-compliance-software', 'us', '/ria-compliance-software'],
  ])('switches %s explicitly to %s and remembers the choice', (path, market, destination) => {
    const response = middleware(new NextRequest(`https://www.complyvault.co${path}?market=${market}&source=email`))
    expect(response.headers.get('location')).toBe(`https://www.complyvault.co${destination}?source=email`)
    expect(response.cookies.get('cv_market')?.value).toBe(market)
    expect(middleware(new NextRequest(response.headers.get('location')!)).status).toBe(200)
  })

  it('consolidates the duplicate FCA page permanently', () => {
    const response = middleware(new NextRequest('https://www.complyvault.co/fca-compliance-software?source=old-link'))
    expect(response.status).toBe(308)
    expect(response.headers.get('location')).toBe('https://www.complyvault.co/uk/fca-compliance-software?source=old-link')
  })

  it('leaves unknown UK routes alone', () => {
    expect(middleware(new NextRequest('https://complyvault.co/uk/missing')).headers.get('location')).toBeNull()
  })

  it.each(['/auth', '/checkout/success', '/admin', '/studio', '/_next/data'])('leaves excluded %s requests alone', (path) => {
    const response = middleware(new NextRequest(`https://www.complyvault.co${path}?market=uk`))
    expect(response.headers.get('location')).toBeNull()
    expect(response.cookies.get('cv_market')).toBeUndefined()
  })

  it.each(['/wp-admin', '/wp-admin/test', '/wp-login', '/wp-login.php'])('keeps %s blocked', (path) => {
    expect(middleware(new NextRequest(`https://www.complyvault.co${path}`)).status).toBe(404)
  })

  it.each(['https://example.com', '//example.com', 'https://complyvault.co.example.com'])('rejects external redirect target %s even during market changes', (target) => {
    const url = new URL('https://www.complyvault.co/pricing?market=uk')
    url.searchParams.set('next', target)
    expect(middleware(new NextRequest(url)).status).toBe(400)
  })
})
