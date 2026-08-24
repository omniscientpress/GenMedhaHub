import type { Metadata } from 'next'

import { HomePageView } from '@/components/home/home-page'
import { SiteShell } from '@/components/shell/site-shell'
import { AGENCY } from '@/config/agency'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Digital experiences, engineered for growth',
    description:
      'GenMedha is a digital technology and transformation partner. We design and engineer websites, products, mobile apps, commerce platforms, and intelligent systems.',
    alternates: { canonical: '/' },
    openGraph: {
      title: 'GenMedha — digital experiences, engineered for growth',
      description:
        'Websites, mobile apps, commerce platforms, and intelligent systems — engineered for companies that need the work to last.',
    },
  }
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: AGENCY.name,
  legalName: AGENCY.legalName,
  url: 'https://genmedha.in',
  email: AGENCY.email,
  telephone: AGENCY.phone,
  sameAs: [AGENCY.sisterSite.href],
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: AGENCY.offices.corporate,
      addressCountry: 'IN',
    },
  ],
}

export default function HomePage() {
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <HomePageView />
    </SiteShell>
  )
}
