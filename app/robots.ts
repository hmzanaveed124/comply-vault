import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/_next/static/', '/_next/image'],
      // Public framework resources must remain crawlable for page rendering.
      disallow: ['/api/', '/dashboard/', '/admin/', '/studio/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
