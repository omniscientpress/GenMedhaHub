import type { Metadata } from 'next'

import { ContactForm } from '@/app/contact/contact-form'
import { Container } from '@/components/layout/container'
import { PageHero } from '@/components/layout/page-hero'
import { Section } from '@/components/layout/section'
import { SITE } from '@/config/content'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a GenMedha project. Tell us what you are building — we reply within two business days.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a project"
        lead="Tell us what you are building, the timeline, and who needs to be in the room. We reply within two business days."
      />
      <Section>
        <Container>
          <ul className="text-muted-foreground max-w-xl list-disc space-y-2 pl-5 text-sm">
            <li>What you need (site, product, app, commerce, transformation, or mixed)</li>
            <li>Current stack, if you have one</li>
            <li>Timeline and decision process</li>
            <li>Whether this is India, US, UK, Gulf, or elsewhere</li>
          </ul>
          <p className="mt-6 text-sm">
            Prefer email? Write to{' '}
            <a href={`mailto:${SITE.email}`} className="underline underline-offset-2">
              {SITE.email}
            </a>{' '}
            with the subject “Project brief”.
          </p>
          <ContactForm />
        </Container>
      </Section>
    </>
  )
}
