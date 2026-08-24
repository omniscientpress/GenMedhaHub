import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif } from 'next/font/google'
import type { ReactNode } from 'react'

import { SiteShell } from '@/components/shell/site-shell'
import { META, SITE } from '@/config/content'

import './globals.css'

const sans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans',
  display: 'swap',
})

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? SITE.url
const isStaging = serverUrl.includes('staging') || serverUrl.includes('preview-')

export const metadata: Metadata = {
  metadataBase: new URL(serverUrl),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: META.homeDescription,
  ...(isStaging ? { robots: { index: false, follow: false } } : {}),
  openGraph: { siteName: SITE.name, type: 'website' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}
