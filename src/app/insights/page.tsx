import type { Metadata } from 'next'

import { CtaBand, PageHero } from '@/components/layout/page-hero'

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Notes on technology, products, commerce architecture, and delivery.',
}

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Written when we have something worth saying."
        lead="The first pieces will appear here. Until then, if you want a point of view on a stack or a programme, start a conversation."
      />
      <CtaBand title="Ask us directly" body="A brief is more useful than an empty blog." />
    </>
  )
}
