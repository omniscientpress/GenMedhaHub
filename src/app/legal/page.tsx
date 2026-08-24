import type { Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { PageHero } from '@/components/layout/page-hero'
import { Section } from '@/components/layout/section'
import { SITE } from '@/config/content'

export const metadata: Metadata = {
  title: 'Legal',
  description: `Policies for genmedha.in — ${SITE.legalName}.`,
}

const docs = [
  { href: '/legal/privacy', title: 'Privacy Policy', body: 'Personal data, subprocessors, DPDP grievance route.' },
  { href: '/legal/terms', title: 'Terms of Service', body: 'Website use, SOW/MSA relationship, Indian jurisdiction.' },
  { href: '/legal/cookies', title: 'Cookie Policy', body: 'Essential cookies. Analytics only if enabled later.' },
]

export default function LegalIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Policies for genmedha.in"
        lead={`${SITE.name} is a brand of ${SITE.legalName}.`}
      />
      <Section>
        <Container className="max-w-3xl space-y-6">
          <p className="text-muted-foreground text-sm leading-relaxed">
            Registered Office: {SITE.offices.registered}
            <br />
            Corporate Office: {SITE.offices.corporate}
            <br />
            Grievance Officer (DPDP Act 2023): {SITE.grievanceOfficer.name}, {SITE.grievanceOfficer.role} —{' '}
            {SITE.grievanceOfficer.phone} — {SITE.grievanceOfficer.email}
          </p>
          <ul className="grid gap-3">
            {docs.map((doc) => (
              <li key={doc.href}>
                <Link href={doc.href} className="border-border hover:border-primary/40 block rounded-lg border p-5">
                  <h2 className="font-semibold">{doc.title}</h2>
                  <p className="text-muted-foreground mt-1 text-sm">{doc.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  )
}
