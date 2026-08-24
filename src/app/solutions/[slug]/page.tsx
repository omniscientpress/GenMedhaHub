import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Container } from '@/components/layout/container'
import { CtaBand, PageHero, Prose } from '@/components/layout/page-hero'
import { Section } from '@/components/layout/section'
import { SOLUTIONS } from '@/config/content'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return SOLUTIONS.map((solution) => ({ slug: solution.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const solution = SOLUTIONS.find((item) => item.slug === slug)
  if (!solution) return { title: 'Solution' }
  return { title: solution.title, description: solution.card }
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params
  const solution = SOLUTIONS.find((item) => item.slug === slug)
  if (!solution) notFound()

  return (
    <>
      <PageHero eyebrow="Solutions" title={solution.title} lead={solution.card} />
      <Section>
        <Container>
          <Prose>{solution.body}</Prose>
        </Container>
      </Section>
      <CtaBand title="Talk architecture" body="We will say stay, extend, or move — with a reason." />
    </>
  )
}
