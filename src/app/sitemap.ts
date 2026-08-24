import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://genmedha.in'
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/work`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/insights`, changeFrequency: 'weekly', priority: 0.6 },
  ]
}
