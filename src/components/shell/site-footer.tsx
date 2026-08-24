import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { AGENCY } from '@/config/agency'
import type { ShellContent } from '@/lib/cms/navigation'
import { cn } from '@/lib/utils'

function FooterLink({ href, label, external }: { href: string; label: string; external?: boolean }) {
  const className =
    'text-foreground/75 hover:text-foreground text-sm underline-offset-2 hover:underline'
  if (external || href.startsWith('http') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        className={className}
        {...(href.startsWith('http') ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
      >
        {label}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  )
}

export function SiteFooter({ shell }: { shell: ShellContent }) {
  const { footerColumns } = shell
  return (
    <footer className="border-border/80 bg-background border-t" role="contentinfo">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-lg font-semibold tracking-[0.12em]">GENMEDHA.</p>
            <p className="text-muted-foreground mt-4 max-w-sm text-sm leading-relaxed">
              A digital technology and transformation partner. We design, engineer, and grow
              products — websites, apps, commerce platforms, and intelligent systems.
            </p>
            <p className="text-muted-foreground mt-6 text-sm">
              {AGENCY.email}
              <br />
              Hyderabad · Vijayawada
              <br />
              India and international markets
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerColumns.map((column) => (
              <div key={column.heading}>
                <h2 className="text-foreground mb-4 text-xs font-semibold tracking-[0.16em] uppercase">
                  {column.heading}
                </h2>
                <ul className="space-y-2.5">
                  {column.items?.map((item) => (
                    <li key={item.href}>
                      <FooterLink href={item.href} label={item.label} external={item.external} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="text-muted-foreground mt-14 flex flex-col items-start justify-between gap-3 border-t pt-6 text-sm sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {AGENCY.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/legal/privacy" className="hover:text-foreground underline-offset-2 hover:underline">
              Privacy
            </Link>
            <Link href="/legal/terms" className="hover:text-foreground underline-offset-2 hover:underline">
              Terms
            </Link>
            <Link href="/legal/cookies" className="hover:text-foreground underline-offset-2 hover:underline">
              Cookies
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export function TrustStripPlaceholder({ show }: { show: boolean }) {
  return (
    <div
      className={cn(
        'flex justify-center gap-4 rounded-md border border-dashed p-4 text-sm',
        show ? 'border-border' : 'border-muted text-muted-foreground',
      )}
      aria-hidden={!show}
    >
      {show ? 'Partner badges render here once earned.' : 'No client logos until they are cleared to publish.'}
    </div>
  )
}
