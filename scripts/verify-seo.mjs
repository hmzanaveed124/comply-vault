import assert from 'node:assert/strict'

// Run against a local production build, a preview, or the public site:
// npm run test:seo -- http://localhost:3000
const base = new URL(process.argv[2] || 'http://localhost:3000')
const canonicalOrigin = 'https://www.complyvault.co'
const cache = new Map()

function attributes(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([\w-]+)\s*=\s*["']([^"']*)["']/g)]
      .map(([, key, value]) => [key.toLowerCase(), value.replaceAll('&amp;', '&')]),
  )
}

async function request(path, headers = {}) {
  const response = await fetch(new URL(path, base), {
    redirect: 'manual',
    headers,
    signal: AbortSignal.timeout(30_000),
  })
  return { response, html: await response.text() }
}

async function readPage(url) {
  if (cache.has(url)) return cache.get(url)
  assert.equal(new URL(url).origin, canonicalOrigin, `Wrong host: ${url}`)
  const { response, html } = await request(new URL(url).pathname)
  assert.equal(response.status, 200, `${url} must return 200 without a redirect`)
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => attributes(tag))
  const canonicals = links.filter(link => link.rel === 'canonical')
  assert.equal(canonicals.length, 1, `Expected one canonical: ${url}`)
  assert.equal(new URL(canonicals[0].href).href, new URL(url).href, `Canonical mismatch: ${url}`)
  const meta = [...html.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => attributes(tag))
  assert(!meta.some(tag => tag.name === 'robots' && /noindex/i.test(tag.content)), `Noindex in sitemap: ${url}`)
  assert(meta.some(tag => tag.name === 'description' && tag.content?.trim()), `Missing description: ${url}`)
  assert(/<title>[^<]+<\/title>/i.test(html), `Missing title: ${url}`)

  const alternates = new Map()
  for (const link of links.filter(link => link.rel === 'alternate' && link.hreflang)) {
    assert(!alternates.has(link.hreflang), `Conflicting ${link.hreflang} tags: ${url}`)
    assert.equal(new URL(link.href).origin, canonicalOrigin, `Redirecting alternate: ${url}`)
    alternates.set(link.hreflang, new URL(link.href).href)
  }
  if (alternates.size) {
    assert([...alternates.values()].includes(new URL(url).href), `Missing self-reference: ${url}`)
  }

  for (const [, body] of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    const parsed = JSON.parse(body)
    const items = Array.isArray(parsed) ? parsed : parsed['@graph'] || [parsed]
    for (const item of items) {
      assert(item['@type'], `Missing schema type: ${url}`)
      if (item['@type'] === 'WebPage' && item.url) {
        assert.equal(item.url, url, `Schema URL mismatch: ${url}`)
      }
      if (item['@type'] === 'SoftwareApplication') {
        assert(item.name && item.offers?.price !== undefined, `Incomplete software offer: ${url}`)
        assert(item.review || item.aggregateRating, `Software rich result lacks review/rating: ${url}`)
      }
    }
  }

  const page = { alternates, html }
  cache.set(url, page)
  return page
}

const { response, html: xml } = await request('/sitemap.xml')
assert.equal(response.status, 200, 'Sitemap must be directly accessible')
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.replaceAll('&amp;', '&'))
assert(urls.length > 0, 'Sitemap is empty')
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs')
for (const url of urls) {
  assert(!/^\/(?:api|studio|admin|checkout)(?:\/|$)/.test(new URL(url).pathname), `Private page in sitemap: ${url}`)
  assert.notEqual(new URL(url).pathname, '/fca-compliance-software', 'Redirected FCA alias in sitemap')
  await readPage(url)
}

for (const [url, page] of cache) {
  for (const [language, alternate] of page.alternates) {
    const other = await readPage(alternate)
    assert.equal(other.alternates.get(language), alternate, `Inconsistent ${language} cluster: ${url}`)
    for (const [key, value] of page.alternates) {
      assert.equal(other.alternates.get(key), value, `Missing reciprocal ${key} link: ${alternate}`)
    }
  }
}

const robots = await request('/robots.txt')
assert.equal(robots.response.status, 200)
assert(robots.html.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`), 'Robots sitemap host mismatch')

for (const path of ['/', '/pricing', '/ria-compliance-software', '/uk', '/uk/pricing', '/uk/fca-compliance-software']) {
  const result = await request(path, { 'x-vercel-ip-country': 'GB', cookie: 'cv_market=uk' })
  assert.equal(result.response.status, 200, `Regional URL changes by location/cookie: ${path}`)
}

const alias = await request('/fca-compliance-software')
assert.equal(alias.response.status, 308, 'Legacy FCA URL should redirect permanently')
assert.equal(new URL(alias.response.headers.get('location'), base).pathname, '/uk/fca-compliance-software')
console.log(`SEO verification passed: ${urls.length} sitemap pages; canonical URLs, reciprocal language links, JSON-LD, robots and regional routing.`)
