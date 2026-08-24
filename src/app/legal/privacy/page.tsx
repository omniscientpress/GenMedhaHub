import type { Metadata } from 'next'

import { Container } from '@/components/layout/container'
import { PageHero, Prose } from '@/components/layout/page-hero'
import { Section } from '@/components/layout/section'
import { SITE } from '@/config/content'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${SITE.legalName} collects and uses personal data on genmedha.in.`,
}

const body = `${SITE.name} ("we", "us") is a brand of ${SITE.legalName}, an Indian private limited company. This policy describes how we collect, use, and protect personal data when you visit genmedha.in, use our contact forms, or engage our services.

Registered Office: ${SITE.offices.registered}
Corporate Office: ${SITE.offices.corporate}

We collect information you provide directly: name, email, company, and project details. We may collect standard web analytics (page views, referrer, device type) if a privacy-respecting analytics tool is enabled later.

We use your data to respond to inquiries, deliver contracted services, improve the website, and comply with legal obligations. We do not sell personal data. We share data with subprocessors only as needed for hosting and email — each under appropriate processing terms.

For India engagements we process data in accordance with the Digital Personal Data Protection Act 2023. Other regions are handled as documented in the MSA for that engagement.

Grievance Officer (DPDP Act 2023): ${SITE.grievanceOfficer.name}, ${SITE.grievanceOfficer.role} — Phone: ${SITE.grievanceOfficer.phone} — Email: ${SITE.grievanceOfficer.email}. Data principals may raise grievances with the Grievance Officer at these details.

You may request access, correction, or deletion of your data by emailing ${SITE.email}. We retain inquiry data for up to 24 months unless a longer period is required for an active contract.

Last updated: August 2026.`

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" lead={`Last updated August 2026 — ${SITE.name}, a brand of ${SITE.legalName}.`} />
      <Section>
        <Container>
          <Prose>{body}</Prose>
        </Container>
      </Section>
    </>
  )
}
