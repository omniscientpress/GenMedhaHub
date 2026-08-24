import type { MetadataRoute } from 'next'

import { SITE } from '@/config/content'

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SERVER_URL ?? SITE.url
  if (base.includes('staging') || base.includes('preview-')) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${base}/sitemap.xml`,
  }
}
