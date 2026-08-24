import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SiteShell } from '@/components/shell/site-shell'
import { Button } from '@/components/ui/button'

export default async function NotFound() {
  return (
    <SiteShell>
      <Section spacing="lg">
        <Container>
          <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">404</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">This page is not on the map.</h1>
          <p className="text-muted-foreground mt-4 max-w-xl text-lg">
            The URL may have moved. Start from the homepage — or tell us what you were looking for.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="cta-primary" className="btn-gradient rounded-full" asChild>
              <Link href="/">Back to homepage</Link>
            </Button>
            <Button variant="outline" className="rounded-full" asChild>
              <Link href="/contact">Start a project</Link>
            </Button>
          </div>
        </Container>
      </Section>
    </SiteShell>
  )
}
