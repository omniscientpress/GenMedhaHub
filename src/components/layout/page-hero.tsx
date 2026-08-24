import Link from 'next/link'
import type { ReactNode } from 'react'

import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Button } from '@/components/ui/button'

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string
  title: string
  lead: string
  children?: ReactNode
}) {
  return (
    <Section spacing="lg" className="border-border/60 border-b">
      <Container className="max-w-3xl">
        {eyebrow ? (
          <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance md:text-5xl">{title}</h1>
        <p className="text-muted-foreground mt-5 text-lg leading-relaxed text-pretty">{lead}</p>
        {children}
      </Container>
    </Section>
  )
}

export function CtaBand({ title, body }: { title: string; body: string }) {
  return (
    <Section>
      <Container>
        <div className="border-border/80 rounded-lg border p-8 md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          <p className="text-muted-foreground mt-3 max-w-xl leading-relaxed">{body}</p>
          <Button className="mt-6" asChild>
            <Link href="/contact">Start a project</Link>
          </Button>
        </div>
      </Container>
    </Section>
  )
}

export function Prose({ children }: { children: string }) {
  return (
    <div className="text-muted-foreground max-w-3xl space-y-4 text-base leading-relaxed">
      {children.split('\n\n').map((paragraph) => (
        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
      ))}
    </div>
  )
}
