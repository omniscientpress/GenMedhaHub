import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Button } from '@/components/ui/button'
import { FOUNDERS, PROCESS, SERVICES, SITE, SOLUTIONS, TECH } from '@/config/content'

function Intro({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h2>
      {body ? <p className="text-muted-foreground mt-4 text-lg leading-relaxed text-pretty">{body}</p> : null}
    </div>
  )
}

export function HomePage() {
  return (
    <>
      <Section spacing="lg">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div>
              <p className="border-border/80 text-muted-foreground inline-flex rounded-full border px-3 py-1 text-xs font-medium tracking-[0.18em] uppercase">
                Digital experiences. Engineered for growth.
              </p>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                We build digital experiences that{' '}
                <span className="font-serif text-gradient italic">move businesses</span> forward.
              </h1>
              <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed">
                Websites, products, mobile applications, commerce platforms, and intelligent systems —
                designed and engineered for companies that need the work to last.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <Link href="/contact">Start a project</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/work">Explore our work</Link>
                </Button>
              </div>
            </div>
            <aside className="border-border/80 from-card/80 rounded-lg border bg-gradient-to-br to-background p-6" aria-label="Technology">
              <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                Contemporary first
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {TECH.contemporary.map((item) => (
                  <li key={item} className="border-border bg-secondary/60 rounded-full border px-3 py-1.5 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground mt-8 text-xs font-semibold tracking-[0.18em] uppercase">
                Proven when it is right
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {TECH.established.map((item) => (
                  <li key={item} className="border-border/70 text-muted-foreground rounded-full border px-3 py-1.5 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground mt-8 text-sm leading-relaxed">
                Architecture first. We recommend the stack the business can own — not the one that is
                fashionable this quarter.
              </p>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="border-border/60 border-t">
        <Container>
          <Intro
            eyebrow="What we do"
            title="Six capabilities. One team."
            body="We are not a WordPress agency, a commerce plugin shop, or an AI studio with a brochure site. Those are tools. GenMedha is the partner that chooses the right ones and delivers the work."
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className="border-border/80 bg-card/60 hover:border-primary/40 flex h-full flex-col rounded-lg border p-6 transition-colors">
                  <p className="text-muted-foreground font-mono text-xs tracking-widest">{service.index}</p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight">{service.title}</h3>
                  <p className="text-muted-foreground mt-3 flex-1 text-sm leading-relaxed">{service.card}</p>
                  <span className="text-primary mt-5 text-sm font-medium">Learn more →</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="bg-secondary/40">
        <Container>
          <Intro
            eyebrow="The agency"
            title="A complete team. Not a freelance network."
            body="Leadership that has built and run delivery businesses, and specialists who take work from discovery through launch — web, products, mobile, commerce, and AI integration."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { t: 'Directors', d: 'Founder directors with entrepreneurial delivery and international corporate experience.' },
              { t: 'Specialists', d: 'Employees across design, engineering, commerce, mobile, and intelligent systems.' },
              { t: 'End-to-end', d: 'One accountable team: discover, design, build, launch, grow.' },
            ].map((item) => (
              <li key={item.t} className="border-border/70 rounded-lg border bg-background/40 p-6">
                <h3 className="font-semibold">{item.t}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{item.d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="border-border/60 border-t">
        <Container>
          <Intro eyebrow="Approach" title="A clear process. No theatre." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((step) => (
              <li key={step.n} className="border-border/70 rounded-lg border p-5">
                <p className="text-muted-foreground font-mono text-xs tracking-widest">{step.n}</p>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section id="commerce" className="border-border/60 border-t">
        <Container>
          <Intro
            eyebrow="Commerce"
            title="The right architecture — not a favourite logo."
            body="Medusa, Shopify, WooCommerce, or custom. We recommend what you can operate in year three."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {SOLUTIONS.map((solution) => (
              <li key={solution.slug}>
                <Link href={solution.href} className="border-border/80 bg-card/50 hover:border-primary/50 flex h-full flex-col rounded-lg border p-5 transition-colors">
                  <h3 className="font-semibold">{solution.title}</h3>
                  <p className="text-muted-foreground mt-3 flex-1 text-sm leading-relaxed">{solution.card}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="border-border/60 border-t">
        <Container>
          <Intro eyebrow="Leadership" title="Founded on experience. Run with purpose." />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <li key={founder.name} className="border-border/80 rounded-lg border p-6">
                <div className="bg-muted/40 mb-5 flex aspect-[16/9] items-end rounded-md p-4">
                  <p className="text-muted-foreground text-sm">Portrait to be placed — supplied photograph of {founder.name} only.</p>
                </div>
                <h3 className="text-xl font-semibold">{founder.name}</h3>
                <p className="text-primary mt-1 text-sm font-medium">{founder.role}</p>
                <p className="text-muted-foreground mt-4 text-sm leading-relaxed">{founder.bio}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link href="/about">About GenMedha</Link>
            </Button>
          </p>
        </Container>
      </Section>

      <Section className="border-border/60 border-t">
        <Container>
          <div className="border-border/80 from-secondary/80 grid items-center gap-10 rounded-lg border bg-gradient-to-br to-background p-8 md:grid-cols-[1.2fr_0.8fr] md:p-12">
            <div>
              <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">{SITE.sister.name}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">AI that works for your business.</h2>
              <p className="text-muted-foreground mt-4 max-w-xl leading-relaxed">
                Intelligent systems are a major GenMedha capability. The dedicated AI division lives on
                genmedha.com — one brand, two sites.
              </p>
              <Button size="lg" className="mt-8" asChild>
                <a href={SITE.sister.href} rel="noopener noreferrer" target="_blank">
                  Visit genmedha.com
                </a>
              </Button>
            </div>
            <p className="text-muted-foreground font-serif text-5xl tracking-tight italic md:text-right md:text-6xl">AI.</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="btn-gradient rounded-lg px-8 py-12 text-[oklch(0.16_0.02_260)] md:px-12 md:py-16">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">Have a project in mind?</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed opacity-85">
              A conversation with no obligation. If we are the wrong room, we will say so. If we are the
              right one, you leave with a path — not a deck.
            </p>
            <ul className="mt-6 flex flex-col gap-2 text-sm sm:flex-row sm:gap-8">
              <li>No-obligation discussion</li>
              <li>Transparent and honest</li>
              <li>Built for a long partnership</li>
            </ul>
            <Button variant="dark" size="lg" className="mt-8" asChild>
              <Link href="/contact">Start a project</Link>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
