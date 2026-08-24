import type { Metadata } from 'next'

import { CtaBand, PageHero } from '@/components/layout/page-hero'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected GenMedha programmes will be published here as we are cleared to show them.',
}

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Selected programmes, when we can show them."
        lead="We do not invent case studies. Until screenshots, live links, and write-ups are ready, this page is the structure — not a gallery of fiction."
      />
      <Section>
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2">
            {['Medusa', 'WooCommerce', 'Web', 'Mobile'].map((label) => (
              <li key={label} className="border-border overflow-hidden rounded-lg border">
                <div className="bg-muted/40 flex aspect-[16/10] items-center justify-center border-b border-dashed">
                  <p className="text-muted-foreground text-sm">Project still forthcoming</p>
                </div>
                <div className="p-5">
                  <p className="text-primary text-xs font-semibold tracking-[0.16em] uppercase">{label}</p>
                  <h2 className="mt-2 text-lg font-semibold">Case study</h2>
                  <p className="text-muted-foreground mt-2 text-sm">
                    Public write-up when clearance exists.
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CtaBand
        title="Evaluating us now?"
        body="The conversation is a better proof than a placeholder grid. Bring the problem. We will walk through relevant work under NDA where we can."
      />
    </>
  )
}
