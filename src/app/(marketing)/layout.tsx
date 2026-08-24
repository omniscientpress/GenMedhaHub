import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif } from 'next/font/google'
import type { ReactNode } from 'react'

import { AGENCY } from '@/config/agency'

import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'
const isStagingOrPreview = serverUrl.includes('staging') || serverUrl.includes('preview-')

/** CMS-backed inner pages need runtime Payload — skip static prerender at build. */
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(serverUrl),
  title: {
    default: 'GenMedha — digital experiences, engineered for growth',
    template: '%s · GenMedha',
  },
  description:
    'GenMedha designs, engineers, and grows digital businesses — websites, products, mobile apps, commerce platforms, and intelligent systems. A brand of GenMedha Solutions Private Limited.',
  ...(isStagingOrPreview ? { robots: { index: false, follow: false } } : {}),
  openGraph: {
    siteName: AGENCY.name,
    type: 'website',
  },
}

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
