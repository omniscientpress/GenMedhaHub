import type { Metadata } from 'next'

import { Container } from '@/components/layout/container'
import { PageHero, Prose } from '@/components/layout/page-hero'
import { Section } from '@/components/layout/section'
import { SITE } from '@/config/content'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: `Cookies and similar technologies on genmedha.in.`,
}

const body = `${SITE.name}, operated by ${SITE.legalName}, uses cookies and similar technologies on genmedha.in.

Essential cookies enable session and security. Analytics cookies, if enabled later, help us understand traffic in aggregate.

Third-party embeds (calendar or chat) may set their own cookies and will only load on pages where they are offered.

You can control cookies through your browser. Disabling essential cookies may affect site functionality. For requests, email ${SITE.email}.

Last updated: August 2026.`

export default function CookiesPage() {
  return (
    <>
      <PageHero title="Cookie Policy" lead="Essential cookies today. Analytics only if we turn it on." />
      <Section>
        <Container>
          <Prose>{body}</Prose>
        </Container>
      </Section>
    </>
  )
}
