import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/src/sanity/fetch'
import { SITE_URL } from '@/lib/site'

// Refresh the discovery list when published blog content changes.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts()
  const blogPosts: MetadataRoute.Sitemap = posts.map((post) => {
    const updated = new Date(post.updatedAt || post.publishedAt)
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      ...(Number.isNaN(updated.getTime()) ? {} : { lastModified: updated }),
    }
  })

  // Only final, indexable routes belong here. The legacy FCA URL redirects.
  // Omit static lastmod values unless an actual content update date is known.
  const paths = [
    '/',
    '/ria-compliance-software',
    '/ria-meeting-documentation',
    '/pricing',
    '/uk',
    '/uk/fca-compliance-software',
    '/uk/pricing',
    '/features',
    '/features/configurable-compliance-framework',
    '/tools/ria-compliance-stack-assessment',
    '/tools/compliance-capacity-calculator',
    '/roi',
    '/sample-audit-pack',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/blog',
  ]

  return [
    ...paths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...blogPosts,
  ]
}
