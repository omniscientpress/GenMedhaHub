import type { Metadata } from 'next'

import { Container } from '@/components/layout/container'
import { PageHero, Prose } from '@/components/layout/page-hero'
import { Section } from '@/components/layout/section'
import { SITE } from '@/config/content'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms governing use of genmedha.in and ${SITE.legalName} services.`,
}

const body = `These Terms of Service govern your use of ${SITE.name} (genmedha.in), a brand operated by ${SITE.legalName}, and any discovery calls or proposals we provide. By using this site you agree to these terms.

Registered Office: ${SITE.offices.registered}

The website content is for general information — it does not constitute a binding offer until a signed Statement of Work (SOW) or Master Services Agreement (MSA) is executed.

You may not scrape, reverse-engineer, or misuse this site. We grant you a limited license to view content for evaluation purposes. All site content, trademarks, and code remain the property of ${SITE.legalName} or our licensors.

Services are delivered under separate MSAs. Liability is limited to fees paid under the applicable SOW in the twelve months preceding a claim, except where prohibited by law.

Disputes are governed by the jurisdiction specified in your MSA; for website-only interactions without a contract, courts at Vijayawada / Hyderabad, India apply, unless otherwise agreed in writing.

Contact ${SITE.email} with questions. Last updated: August 2026.`

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of Service" lead={`Last updated August 2026 — ${SITE.legalName}.`} />
      <Section>
        <Container>
          <Prose>{body}</Prose>
        </Container>
      </Section>
    </>
  )
}
