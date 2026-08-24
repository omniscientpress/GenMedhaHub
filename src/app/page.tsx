import type { Metadata } from 'next'

import { HomePage } from '@/components/home/home-page'
import { META, SITE } from '@/config/content'

export const metadata: Metadata = {
  title: META.homeTitle,
  description: META.homeDescription,
  alternates: { canonical: '/' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  email: SITE.email,
  sameAs: [SITE.sister.href],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomePage />
    </>
  )
}
