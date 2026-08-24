import type { Metadata } from 'next'

import { Container } from '@/components/layout/container'
import { CtaBand, PageHero } from '@/components/layout/page-hero'
import { Section } from '@/components/layout/section'
import { FOUNDERS, SITE } from '@/config/content'

export const metadata: Metadata = {
  title: 'About',
  description: 'GenMedha Solutions Private Limited — a digital technology and transformation agency led by Siva Kola and Srini Dova.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A technology company built to deliver complete programmes."
        lead="GenMedha Solutions Private Limited designs, engineers, and grows digital businesses for clients in India and international markets."
      />
      <Section>
        <Container className="max-w-3xl space-y-6">
          <h2 className="text-2xl font-semibold">Who we are</h2>
          <p className="text-muted-foreground leading-relaxed">
            GenMedha is a digital technology and transformation agency. We bring together web
            engineering, digital products, mobile applications, commerce, intelligent systems, and
            growth — under one leadership team and one delivery practice.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We work with startups, growing companies, established businesses, and international teams.
            The brand should feel capable of serious, high-value work. That is the standard we hold
            the site — and the delivery — to.
          </p>
          <h2 className="pt-4 text-2xl font-semibold">How we are organised</h2>
          <p className="text-muted-foreground leading-relaxed">
            Experienced founder directors set the standard. Specialist employees take programmes end
            to end: discovery, design, engineering, launch, and growth. You are not buying a logo and
            a freelance network. You are hiring a complete agency.
          </p>
        </Container>
      </Section>
      <Section className="border-border/60 border-t">
        <Container>
          <h2 className="text-2xl font-semibold">Leadership</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <li key={founder.name} className="border-border/80 rounded-lg border p-6">
                <div className="bg-muted/40 mb-5 flex aspect-[16/9] items-end rounded-md p-4">
                  <p className="text-muted-foreground text-sm">
                    Portrait pending — supplied photograph of {founder.name} only. No generated likeness.
                  </p>
                </div>
                <h3 className="text-xl font-semibold">{founder.name}</h3>
                <p className="text-primary mt-1 text-sm">{founder.role}</p>
                <p className="text-muted-foreground mt-4 text-sm leading-relaxed">{founder.bio}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section className="border-border/60 border-t">
        <Container className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-semibold">Offices</h2>
          <p className="text-muted-foreground leading-relaxed">
            Registered office: {SITE.offices.registered}
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Corporate office: {SITE.offices.corporate}
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Delivery is remote-first with overlap into international working hours. We do not list
            fictional offices abroad.
          </p>
          <h2 className="pt-6 text-2xl font-semibold">Two sites, one company</h2>
          <p className="text-muted-foreground leading-relaxed">
            GenMedha.in is the flagship agency. GenMedha.com is the dedicated AI division. Same
            company. Different job. Deep AI offerings are not duplicated here.
          </p>
        </Container>
      </Section>
      <CtaBand title="Work with us" body="Start a project brief. We reply within two business days." />
    </>
  )
}
