import type { Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { CtaBand, PageHero } from '@/components/layout/page-hero'
import { Section } from '@/components/layout/section'
import { SERVICES } from '@/config/content'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Six GenMedha capabilities: AI, web engineering, digital products, mobile, commerce, and digital transformation.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="What we design, engineer, and grow"
        lead="Six practices. One accountable team. From first brief to launch and ongoing improvement."
      />
      <Section>
        <Container>
          <ul className="grid gap-4 md:grid-cols-2">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={service.href}
                  className="border-border/80 hover:border-primary/40 flex h-full flex-col rounded-lg border p-6"
                >
                  <p className="text-muted-foreground font-mono text-xs">{service.index}</p>
                  <h2 className="mt-2 text-xl font-semibold">{service.title}</h2>
                  <p className="text-muted-foreground mt-3 flex-1 text-sm leading-relaxed">{service.card}</p>
                  <span className="text-primary mt-5 text-sm">Read more →</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CtaBand
        title="Tell us what you are trying to ship."
        body="We will tell you which practice it belongs in — and whether we should start with discovery."
      />
    </>
  )
}
