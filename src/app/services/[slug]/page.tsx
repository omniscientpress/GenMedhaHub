import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Container } from '@/components/layout/container'
import { CtaBand, PageHero, Prose } from '@/components/layout/page-hero'
import { Section } from '@/components/layout/section'
import { SERVICES, SITE } from '@/config/content'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = SERVICES.find((item) => item.slug === slug)
  if (!service) return { title: 'Service' }
  return { title: service.title, description: service.lead }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = SERVICES.find((item) => item.slug === slug)
  if (!service) notFound()

  return (
    <>
      <PageHero eyebrow={`Services · ${service.index}`} title={service.title} lead={service.lead} />
      <Section>
        <Container>
          <Prose>{service.body}</Prose>
          <p className="text-muted-foreground mt-8 max-w-2xl text-sm leading-relaxed">
            <span className="text-foreground font-medium">For teams who: </span>
            {service.forWhom}
          </p>
          {service.slug === 'ai-intelligent-systems' ? (
            <p className="mt-6 text-sm">
              Deeper AI work:{' '}
              <a href={SITE.sister.href} className="underline underline-offset-2" rel="noopener noreferrer" target="_blank">
                {SITE.sister.name}
              </a>
            </p>
          ) : null}
        </Container>
      </Section>
      <CtaBand title="Start a conversation" body="Bring the problem. We will say if this practice is the right door." />
    </>
  )
}
