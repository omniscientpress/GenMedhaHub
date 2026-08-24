import type { Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { CtaBand, PageHero } from '@/components/layout/page-hero'
import { Section } from '@/components/layout/section'
import { SOLUTIONS } from '@/config/content'

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'Commerce and platform solutions: Medusa, Shopify, WooCommerce, headless, and custom.',
}

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Solutions by architecture"
        lead="Same team. Different stacks. We recommend the one you can operate in year three."
      />
      <Section>
        <Container>
          <ul className="grid gap-4 md:grid-cols-2">
            {SOLUTIONS.map((solution) => (
              <li key={solution.slug}>
                <Link href={solution.href} className="border-border/80 hover:border-primary/40 block h-full rounded-lg border p-6">
                  <h2 className="text-xl font-semibold">{solution.title}</h2>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{solution.card}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CtaBand title="Help us choose a stack" body="If you are unsure, discovery is the right first engagement." />
    </>
  )
}
