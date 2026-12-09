import assert from 'node:assert/strict'

// Run against a local production build, a preview, or the public site:
// npm run test:seo -- http://localhost:3000
const base = new URL(process.argv[2] || 'http://localhost:3000')
const canonicalOrigin = 'https://www.complyvault.co'
const cache = new Map()
const titles = new Map()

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
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim()
  assert(title, `Missing title: ${url}`)
  assert(!titles.has(title) || titles.get(title) === url, `Duplicate title: ${url} and ${titles.get(title)}`)
  titles.set(title, url)
  assert.equal([...html.matchAll(/<h1\b[^>]*>/gi)].length, 1, `Expected one H1: ${url}`)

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
  assert.notEqual(new URL(url).pathname, '/roi', 'Legacy ROI redirect in sitemap')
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

// Inspect actual rendered links, including navigation, blog content and CTAs.
// Cache target requests so shared navigation is checked once, not per page.
const linkErrors = []
const incoming = new Map(urls.map(url => [new URL(url).pathname, new Set()]))
const targets = new Map([...cache].map(([url, page]) => [new URL(url).pathname, Promise.resolve({ status: 200, html: page.html })]))
for (const [source, page] of cache) {
  for (const [element, tag, body] of page.html.matchAll(/(<a\b[^>]*>)([\s\S]*?)<\/a>/gi)) {
    const href = attributes(tag).href
    if (!href) continue
    const label = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    assert(!/^(?:click here|here|read more|learn more|more)$/i.test(label), `Non-descriptive link: ${source} → ${href}`)
    assert(!element.includes('href="https://www.sec.gov/newsroom/press-releases/2026-73"'), `Broken SEC citation: ${source}`)
    const target = new URL(href, source)
    if (target.origin !== canonicalOrigin) continue
    if (target.pathname !== new URL(source).pathname) incoming.get(target.pathname)?.add(source)
    if (!targets.has(target.pathname)) {
      targets.set(target.pathname, request(target.pathname).then(({ response, html }) => ({ status: response.status, html })))
    }
    const result = await targets.get(target.pathname)
    if (result.status !== 200) linkErrors.push(`Broken or redirecting link: ${source} → ${href} (${result.status})`)
    if (target.hash) {
      const fragment = decodeURIComponent(target.hash.slice(1))
      const ids = [...result.html.matchAll(/\bid=["']([^"']+)["']/g)].map(([, id]) => id)
      if (!ids.includes(fragment)) linkErrors.push(`Missing anchor: ${source} → ${href}`)
    }
  }
}

assert.deepEqual(linkErrors, [], 'Internal link errors')
for (const [path, sources] of incoming) {
  assert(sources.size >= 2, `Fewer than two referring pages: ${path} (${sources.size})`)
}

// Validate the crawler index structure and every listed destination against rendered pages.
const llms = await request('/llms.txt')
assert.equal(llms.response.status, 200, 'llms.txt must be directly accessible')
assert(llms.response.headers.get('content-type')?.includes('text/plain'), 'llms.txt must be plain text')
assert.equal([...llms.html.matchAll(/^# /gm)].length, 1, 'llms.txt must have one project H1')
assert(llms.html.startsWith('# ComplyVault\n\n> '), 'llms.txt must open with project name and summary')
const fileLists = llms.html.split(/^## .+$/gm).slice(1)
assert(fileLists.length > 0, 'llms.txt must provide resource sections')
for (const list of fileLists) {
  const entries = list.trim().split(/\n/).filter(Boolean)
  assert(entries.length > 0 && entries.every(line => /^- \[[^\]]+\]\(https:\/\/www\.complyvault\.co\/[^)]*\): .+/.test(line)), 'Invalid llms.txt resource list')
  for (const entry of entries) {
    const destination = entry.match(/\]\(([^)]+)\)/)[1]
    assert(cache.has(destination), `llms.txt destination absent from sitemap: ${destination}`)
  }
}

const roi = await request('/roi')
assert.equal(roi.response.status, 308, 'Legacy ROI URL must permanently redirect')
assert.equal(new URL(roi.response.headers.get('location'), base).pathname, '/tools/compliance-capacity-calculator')

const robots = await request('/robots.txt')
assert.equal(robots.response.status, 200)
assert(robots.html.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`), 'Robots sitemap host mismatch')

// Check the actual framework URLs emitted by the server, not just allow-list text.
const publicRules = robots.html.split(/\r?\n/)
  .map(line => line.match(/^(Allow|Disallow):\s*(\S+)/i))
  .filter(Boolean)
  .map(([, directive, path]) => ({ allow: directive.toLowerCase() === 'allow', path }))
const renderingResources = new Map()
for (const [url, page] of cache) {
  for (const [tag] of page.html.matchAll(/<(?:link|script|img)\b[^>]*>/gi)) {
    const attrs = attributes(tag)
    const value = attrs.src || attrs.href
    if (!value) continue
    const resource = new URL(value, url)
    if (resource.origin !== canonicalOrigin || !resource.pathname.startsWith('/_next/')) continue
    const applicable = publicRules.filter(rule => resource.pathname.startsWith(rule.path))
      .sort((a, b) => b.path.length - a.path.length || Number(b.allow) - Number(a.allow))
    assert(applicable[0]?.allow ?? true, `Robots blocks rendering resource: ${resource.href}`)
    const kind = resource.pathname.startsWith('/_next/image') ? 'image' : resource.pathname.split('.').pop()
    if (!renderingResources.has(kind)) renderingResources.set(kind, resource.pathname + resource.search)
  }
}
assert(renderingResources.has('css') && renderingResources.has('js'), 'Expected rendered CSS and JavaScript resources')
for (const resource of renderingResources.values()) {
  const result = await request(resource)
  assert.equal(result.response.status, 200, `Rendering resource unavailable: ${resource}`)
}

const archive = cache.get(`${canonicalOrigin}/blog/archive-vs-supervisory-system`)
assert(archive, 'Archive comparison article missing from sitemap')
assert(archive.html.includes('id="archive-supervision-questions"'), 'Archive comparison Q&A is not server-rendered')
assert(archive.html.includes('RIA compliance software to track and document compliance obligations'), 'Archive comparison lacks obligation-tracking guidance')
for (const [url, page] of cache) {
  if (url !== `${canonicalOrigin}/blog/archive-vs-supervisory-system`) {
    assert(!page.html.includes('id="archive-supervision-questions"'), `Article-specific Q&A leaked onto ${url}`)
  }
}

for (const path of ['/', '/pricing', '/ria-compliance-software', '/uk', '/uk/pricing', '/uk/fca-compliance-software']) {
  const result = await request(path, { 'x-vercel-ip-country': 'GB', cookie: 'cv_market=uk' })
  assert.equal(result.response.status, 200, `Regional URL changes by location/cookie: ${path}`)
}

const alias = await request('/fca-compliance-software')
assert.equal(alias.response.status, 308, 'Legacy FCA URL should redirect permanently')
assert.equal(new URL(alias.response.headers.get('location'), base).pathname, '/uk/fca-compliance-software')
console.log(`SEO verification passed: ${urls.length} sitemap pages; unique titles, single H1s, descriptive links, two referring pages per URL, internal links and anchors, canonical URLs, reciprocal language links, JSON-LD, robots, llms.txt and regional/legacy routing.`)
