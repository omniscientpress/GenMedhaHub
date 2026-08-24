import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Button } from '@/components/ui/button'
import {
  AGENCY,
  CAPABILITIES,
  COMMERCE_PLATFORMS,
  FOUNDERS,
  PROCESS_STEPS,
  PROOF_POINTS,
  TECH_HIERARCHY,
  WORK_PLACEHOLDERS,
} from '@/config/agency'

function SectionIntro({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string
  title: string
  body?: string
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h2>
      {body ? <p className="text-muted-foreground mt-4 text-lg leading-relaxed text-pretty">{body}</p> : null}
    </div>
  )
}

export function HomePageView() {
  return (
    <>
      <Hero />
      <Capabilities />
      <Proof />
      <Work />
      <Commerce />
      <Breadth />
      <Process />
      <Leadership />
      <AiGateway />
      <FinalCta />
    </>
  )
}

function Hero() {
  return (
    <Section spacing="lg" className="relative overflow-hidden">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="animate-fade-up max-w-2xl">
            <p className="border-border/80 text-muted-foreground inline-flex rounded-full border px-3 py-1 text-xs font-medium tracking-[0.18em] uppercase">
              Digital experiences. Engineered for growth.
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              We build digital experiences that{' '}
              <span className="font-serif text-gradient italic">move businesses</span> forward.
            </h1>
            <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed text-pretty">
              Websites, mobile apps, commerce platforms, and intelligent systems — designed and
              engineered for companies that need work to last.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="cta-primary" size="lg" className="btn-gradient rounded-full" asChild>
                <Link href="/#work">Explore our work</Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full" asChild>
                <Link href="/contact">Talk to an expert</Link>
              </Button>
            </div>
          </div>

          <aside
            className="border-border/80 from-card/80 to-background rounded-lg border bg-gradient-to-br p-6 shadow-2xl"
            aria-label="Technology authority"
          >
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              Lead with contemporary stacks
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {TECH_HIERARCHY.contemporary.map((item) => (
                <li
                  key={item}
                  className="border-border bg-secondary/60 rounded-full border px-3 py-1.5 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mt-8 text-xs font-semibold tracking-[0.18em] uppercase">
              Proven platforms when they are the right fit
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {TECH_HIERARCHY.established.map((item) => (
                <li
                  key={item}
                  className="border-border/70 text-muted-foreground rounded-full border px-3 py-1.5 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mt-8 text-sm leading-relaxed">
              Architecture first. We recommend the stack the business can own — not the one that
              is fashionable this quarter.
            </p>
          </aside>
        </div>
      </Container>
    </Section>
  )
}

function Capabilities() {
  return (
    <Section id="capabilities" className="border-border/60 border-t">
      <Container>
        <SectionIntro
          eyebrow="What we do"
          title="End-to-end digital technology for modern businesses."
          body="Six capabilities. Not a seventh invented to pad the sitemap. AI is a major practice — deeper offerings live on GenMedha.com."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {CAPABILITIES.map((capability) => (
            <li key={capability.id} id={capability.id}>
              <article className="border-border/80 bg-card/60 hover:border-primary/40 flex h-full flex-col rounded-lg border p-6 transition-colors">
                <p className="text-muted-foreground font-mono text-xs tracking-widest">
                  {capability.index}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{capability.title}</h3>
                <p className="text-muted-foreground mt-3 flex-1 text-sm leading-relaxed">
                  {capability.summary}
                </p>
                <p className="text-muted-foreground mt-5 text-xs tracking-wide uppercase">
                  {capability.leads.join(' · ')}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

function Proof() {
  return (
    <Section className="bg-secondary/40">
      <Container>
        <SectionIntro
          eyebrow="Experience"
          title="Credibility without invented proof."
          body="These figures are from the founder brief. Historical website volume is from prior practice whose project records are no longer held — we do not invent those client names."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_POINTS.map((point) => (
            <li key={point.label} className="border-border/70 rounded-lg border bg-background/40 p-6">
              <p className="text-3xl font-semibold tracking-tight">{point.value}</p>
              <p className="mt-2 font-medium">{point.label}</p>
              <p className="text-muted-foreground mt-1 text-sm">{point.context}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

function Work() {
  return (
    <Section id="work" className="border-border/60 border-t">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">Work</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Real projects will live here.
            </h2>
          </div>
          <Button variant="outline" className="rounded-full" asChild>
            <Link href="/work">View all work</Link>
          </Button>
        </div>
        <p className="text-muted-foreground mt-4 max-w-2xl text-lg">
          Medusa, WooCommerce, WordPress, and mobile case studies will be published as screenshots
          and write-ups are cleared. Until then these slots stay visibly empty — they are not
          fictional case studies.
        </p>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {WORK_PLACEHOLDERS.map((item) => (
            <li key={item.category}>
              <article className="border-border overflow-hidden rounded-lg border">
                <div className="bg-muted/50 flex aspect-[16/10] items-center justify-center border-b border-dashed">
                  <p className="text-muted-foreground px-6 text-center text-sm">
                    Project still forthcoming
                  </p>
                </div>
                <div className="p-5">
                  <p className="text-primary text-xs font-semibold tracking-[0.16em] uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{item.note}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

function Commerce() {
  return (
    <Section id="commerce" className="border-border/60 border-t">
      <Container>
        <SectionIntro
          eyebrow="Commerce engineering"
          title="Choose the architecture the business can own."
          body="We are not a Medusa shop, a WooCommerce shop, or a Shopify shop. Those are tools. The work is recommending — and building — the right one."
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {COMMERCE_PLATFORMS.map((platform) => (
            <li key={platform.name}>
              <Link
                href={platform.href}
                className="border-border/80 bg-card/50 hover:border-primary/50 flex h-full flex-col rounded-lg border p-6 transition-colors"
              >
                <h3 className="text-lg font-semibold">{platform.name}</h3>
                <p className="text-muted-foreground mt-3 flex-1 text-sm leading-relaxed">
                  {platform.body}
                </p>
                <span className="text-primary mt-5 text-sm font-medium">Explore →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

function Breadth() {
  return (
    <Section id="products" className="bg-secondary/30">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2">
          <article className="border-border/80 rounded-lg border p-8" id="mobile">
            <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">
              04 — Mobile
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
              Mobile is a core competency, not a footnote.
            </h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              iOS, Android, and cross-platform applications — customer apps, business apps, mobile
              commerce, authentication, payments, and notifications. Real mobile case studies will
              be added as they can be shown.
            </p>
          </article>
          <article className="border-border/80 rounded-lg border p-8" id="growth">
            <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">
              03 & 06 — Products and growth
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
              Products, portals, and the work after launch.
            </h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              SaaS, dashboards, and internal tools on one side. Strategy, modernization,
              integration, SEO, performance, and CRO on the other. Implementation connected to
              business outcomes — not a slide that only recommends more slides.
            </p>
          </article>
        </div>
      </Container>
    </Section>
  )
}

function Process() {
  return (
    <Section className="border-border/60 border-t">
      <Container>
        <SectionIntro eyebrow="Approach" title="A clear process. Real results." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <li key={step.n} className="border-border/70 rounded-lg border p-5">
              <p className="text-muted-foreground font-mono text-xs tracking-widest">{step.n}</p>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}

function Leadership() {
  return (
    <Section id="leadership" className="border-border/60 border-t">
      <Container>
        <SectionIntro
          eyebrow="Leadership"
          title="Founded on experience. Driven by purpose."
          body="Use the supplied photographs of Siva Kola and Srini Dova here. Frames below are empty on purpose — we will not generate faces."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {FOUNDERS.map((founder) => (
            <li key={founder.name}>
              <article className="border-border/80 overflow-hidden rounded-lg border">
                <div className="bg-muted/40 flex aspect-[4/5] max-h-80 items-end p-5 sm:max-h-96">
                  <p className="text-muted-foreground text-sm">
                    Portrait pending — place the supplied photograph of {founder.name}. Do not
                    substitute a generated likeness.
                  </p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{founder.name}</h3>
                  <p className="text-primary mt-1 text-sm font-medium">{founder.role}</p>
                  <p className="text-muted-foreground mt-4 text-sm leading-relaxed">{founder.bio}</p>
                  <p className="mt-4">
                    <a
                      href={`mailto:${AGENCY.email}?subject=${encodeURIComponent(`For ${founder.name}`)}`}
                      className="text-sm underline-offset-2 hover:underline"
                    >
                      Email via {AGENCY.email}
                    </a>
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

function AiGateway() {
  return (
    <Section className="border-border/60 border-t">
      <Container>
        <div className="border-border/80 from-secondary/80 to-background grid items-center gap-10 overflow-hidden rounded-lg border bg-gradient-to-br p-8 md:grid-cols-[1.2fr_0.8fr] md:p-12">
          <div>
            <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">
              GenMedha.com
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance">
              AI that works for your business.
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl leading-relaxed">
              Intelligent systems, agents, and automation are a major GenMedha capability. The
              dedicated AI division lives on genmedha.com — one brand, two sites, no duplicate
              brochure.
            </p>
            <Button variant="cta-primary" size="lg" className="btn-gradient mt-8 rounded-full" asChild>
              <a href={AGENCY.sisterSite.href} rel="noopener noreferrer" target="_blank">
                Visit genmedha.com
              </a>
            </Button>
          </div>
          <p className="text-muted-foreground font-serif text-5xl tracking-tight italic md:text-right md:text-6xl">
            AI.
          </p>
        </div>
      </Container>
    </Section>
  )
}

function FinalCta() {
  return (
    <Section>
      <Container>
        <div className="btn-gradient rounded-lg px-8 py-12 text-[oklch(0.16_0.02_260)] md:px-12 md:py-16">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            Have a project in mind?
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed opacity-85">
            A conversation with no obligation. We will say if we are the wrong room. If we are the
            right one, you leave with a path — not a deck.
          </p>
          <ul className="mt-6 flex flex-col gap-2 text-sm sm:flex-row sm:gap-8">
            <li>No-obligation discussion</li>
            <li>Transparent and honest</li>
            <li>Built for a long partnership</li>
          </ul>
          <Button
            variant="secondary"
            size="lg"
            className="mt-8 rounded-full bg-[oklch(0.16_0.02_260)] text-white hover:bg-[oklch(0.22_0.02_260)]"
            asChild
          >
            <Link href="/contact">Start a project</Link>
          </Button>
        </div>
      </Container>
    </Section>
  )
}
