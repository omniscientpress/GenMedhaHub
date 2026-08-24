'use client'

import { MenuIcon } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { SITE } from '@/config/content'
import { footerColumns, isNavGroup, primaryNav, type NavGroup, type NavItem } from '@/config/navigation'

function DesktopDropdown({ item }: { item: NavGroup }) {
  return (
    <ul className="grid w-72 gap-1 p-3">
      {item.items.map((link) => (
        <li key={link.href}>
          <NavigationMenuLink asChild>
            <Link href={link.href}>{link.label}</Link>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  )
}

function MobileItem({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  if (!isNavGroup(item)) {
    return (
      <Link href={item.href} onClick={onNavigate} className="hover:bg-accent flex min-h-11 items-center rounded-md px-3 text-sm font-medium">
        {item.label}
      </Link>
    )
  }
  return (
    <div className="px-3 py-2">
      <Link href={item.href ?? '#'} onClick={onNavigate} className="text-sm font-medium">
        {item.label}
      </Link>
      <ul className="mt-2 space-y-1">
        {item.items.map((link) => (
          <li key={link.href}>
            <Link href={link.href} onClick={onNavigate} className="text-muted-foreground hover:text-foreground block py-1.5 text-sm">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="border-border/80 bg-background/80 sticky top-0 z-40 border-b backdrop-blur-md" role="banner">
      <Container>
        <div className="flex h-[var(--header-height)] items-center justify-between gap-4">
          <Link href="/" className="inline-flex flex-col justify-center">
            <span className="text-lg font-semibold tracking-[0.12em]">GENMEDHA.</span>
            <span className="text-muted-foreground text-[0.65rem] tracking-[0.14em] uppercase">
              Digital technology
            </span>
          </Link>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              {primaryNav.map((item) =>
                isNavGroup(item) ? (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <DesktopDropdown item={item} />
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuLink asChild>
                      <Link href={item.href} className="px-3 py-2 text-sm font-medium">
                        {item.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ),
              )}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2">
            <Button variant="outline" className="hidden h-9 px-4 text-xs lg:inline-flex" asChild>
              <a href={SITE.sister.href} rel="noopener noreferrer" target="_blank">
                {SITE.sister.label} ↗
              </a>
            </Button>
            <Button className="hidden sm:inline-flex" asChild>
              <Link href="/contact">Start a project</Link>
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                  <MenuIcon />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetTitle>GENMEDHA.</SheetTitle>
                <nav className="mt-4 space-y-1" aria-label="Mobile">
                  {primaryNav.map((item) => (
                    <MobileItem key={item.label} item={item} onNavigate={() => setOpen(false)} />
                  ))}
                </nav>
                <div className="mt-6 flex flex-col gap-2">
                  <Button variant="outline" asChild>
                    <a href={SITE.sister.href} rel="noopener noreferrer" target="_blank">
                      {SITE.sister.label}
                    </a>
                  </Button>
                  <Button asChild>
                    <Link href="/contact" onClick={() => setOpen(false)}>
                      Start a project
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  )
}

function FooterLink({ href, label, external }: { href: string; label: string; external?: boolean }) {
  const className = 'text-foreground/75 hover:text-foreground text-sm underline-offset-2 hover:underline'
  if (external || href.startsWith('http') || href.startsWith('mailto:')) {
    return (
      <a href={href} className={className} {...(href.startsWith('http') ? { rel: 'noopener noreferrer', target: '_blank' } : {})}>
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

export function SiteFooter() {
  return (
    <footer className="border-border/80 bg-background border-t" role="contentinfo">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-lg font-semibold tracking-[0.12em]">GENMEDHA.</p>
            <p className="text-muted-foreground mt-4 max-w-sm text-sm leading-relaxed">
              A digital technology and transformation partner. We design, engineer, and grow products —
              websites, apps, commerce platforms, and intelligent systems.
            </p>
            <p className="text-muted-foreground mt-6 text-sm">
              {SITE.email}
              <br />
              Hyderabad · Vijayawada
              <br />
              India and international markets
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerColumns.map((column) => (
              <div key={column.heading}>
                <h2 className="mb-4 text-xs font-semibold tracking-[0.16em] uppercase">{column.heading}</h2>
                <ul className="space-y-2.5">
                  {column.items.map((item) => (
                    <li key={item.href}>
                      <FooterLink href={item.href} label={item.label} external={item.external} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="text-muted-foreground mt-14 flex flex-col gap-3 border-t pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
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

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="bg-primary text-primary-foreground sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  )
}
