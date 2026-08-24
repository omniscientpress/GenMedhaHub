import type { MetadataRoute } from 'next'

import { SERVICES, SITE, SOLUTIONS } from '@/config/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SERVER_URL ?? SITE.url
  const staticPaths = ['/', '/services', '/solutions', '/work', '/about', '/insights', '/contact', '/legal', '/legal/privacy', '/legal/terms', '/legal/cookies']
  return [
    ...staticPaths.map((path) => ({
      url: `${base}${path === '/' ? '/' : path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.7,
    })),
    ...SERVICES.map((service) => ({
      url: `${base}${service.href}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...SOLUTIONS.map((solution) => ({
      url: `${base}${solution.href}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
