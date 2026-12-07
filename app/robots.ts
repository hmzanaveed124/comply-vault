import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/_next/static/', '/_next/image'],
      disallow: ['/api/', '/dashboard/', '/admin/', '/studio/', '/_next/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
