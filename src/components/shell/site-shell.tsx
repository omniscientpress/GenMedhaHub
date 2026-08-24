import type { ReactNode } from 'react'

import { MobileCtaBar } from '@/components/shell/mobile-cta-bar'
import { SiteFooter } from '@/components/shell/site-footer'
import { SiteHeader } from '@/components/shell/site-header'
import { SkipLink } from '@/components/shell/skip-link'
import { resolveShellContent } from '@/lib/cms/navigation'

interface SiteShellProps {
  children: ReactNode
  breadcrumbs?: ReactNode
}

/** 2.0 chrome is driven by the agency IA config — not the legacy CMS navigation global. */
export async function SiteShell({ children, breadcrumbs }: SiteShellProps) {
  const shell = resolveShellContent(null, null, {
    label: 'Start a project',
    href: '/contact',
  })

  return (
    <>
      <SkipLink />
      <SiteHeader shell={shell} />
      {breadcrumbs}
      <main
        id="main-content"
        className="min-h-[calc(100vh-var(--header-height))] pb-[var(--mobile-cta-height)] md:pb-0"
      >
        {children}
      </main>
      <SiteFooter shell={shell} />
      <MobileCtaBar shell={shell} />
    </>
  )
}
