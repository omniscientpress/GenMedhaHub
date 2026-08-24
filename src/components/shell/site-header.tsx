'use client'

import { MenuIcon } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import { Container } from '@/components/layout/container'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { AGENCY } from '@/config/agency'
import { isNavGroup, type NavGroup, type NavItem } from '@/config/navigation'
import type { ShellContent } from '@/lib/cms/navigation'
import { cn } from '@/lib/utils'

function NavDropdownContent({ item }: { item: NavGroup }) {
  return (
    <ul className="grid gap-1 p-3 md:w-72">
      {item.items?.map((link) => (
        <li key={link.href}>
          <NavigationMenuLink asChild>
            <Link
              href={link.href}
              className="hover:bg-accent hover:text-accent-foreground block rounded-md px-3 py-2 text-sm"
            >
              {link.label}
            </Link>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  )
}

function MobileNavSection({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  if (!isNavGroup(item)) {
    return (
      <Link
        href={item.href}
        onClick={onNavigate}
        className="hover:bg-accent flex min-h-11 items-center rounded-md px-3 text-sm font-medium"
      >
        {item.label}
      </Link>
    )
  }

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value={item.label} className="border-none">
        <AccordionTrigger className="px-3 py-2 hover:no-underline">{item.label}</AccordionTrigger>
        <AccordionContent className="px-3 pb-2">
          <ul className="space-y-1">
            {item.items?.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onNavigate}
                  className="hover:bg-accent block rounded-md px-2 py-2 text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export function SiteHeader({ shell }: { shell: ShellContent }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { primaryNav, headerCtaHref, headerCtaLabel, mobileCtaHref, mobileCtaLabel } = shell

  return (
    <header
      className="border-border/80 bg-background/80 sticky top-0 z-40 border-b backdrop-blur-md"
      role="banner"
    >
      <Container>
        <div className="flex h-[var(--header-height)] items-center justify-between gap-4">
          <Link
            href="/"
            className="text-foreground focus-visible:outline-ring inline-flex flex-col justify-center underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span className="text-lg font-semibold tracking-[0.12em]">GENMEDHA.</span>
            <span className="text-muted-foreground text-[0.65rem] tracking-[0.14em] uppercase">
              Digital technology
            </span>
          </Link>

          <NavigationMenu className="hidden lg:flex" viewport={false}>
            <NavigationMenuList>
              {primaryNav.map((item) =>
                isNavGroup(item) ? (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuTrigger className="bg-transparent text-sm">
                      {item.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <NavDropdownContent item={item} />
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuLink asChild>
                      <Link href={item.href} className={cn('px-3 py-2 text-sm font-medium')}>
                        {item.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ),
              )}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden rounded-full border-border/80 lg:inline-flex" asChild>
              <a href={AGENCY.sisterSite.href} rel="noopener noreferrer" target="_blank">
                {AGENCY.sisterSite.label}
                <span className="text-muted-foreground text-xs">↗</span>
              </a>
            </Button>
            <Button variant="cta-primary" className="btn-gradient hidden rounded-full sm:inline-flex" asChild>
              <Link href={headerCtaHref}>{headerCtaLabel}</Link>
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                  <MenuIcon />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-sm">
                <SheetHeader>
                  <SheetTitle>GENMEDHA.</SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile primary navigation" className="mt-4 space-y-1">
                  {primaryNav.map((item) => (
                    <MobileNavSection
                      key={isNavGroup(item) ? item.label : item.href}
                      item={item}
                      onNavigate={() => setMobileOpen(false)}
                    />
                  ))}
                </nav>
                <div className="mt-6 flex flex-col gap-2">
                  <Button variant="outline" asChild>
                    <a
                      href={AGENCY.sisterSite.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      onClick={() => setMobileOpen(false)}
                    >
                      {AGENCY.sisterSite.label}
                    </a>
                  </Button>
                  <Button variant="cta-primary" className="btn-gradient w-full" asChild>
                    <Link href={mobileCtaHref} onClick={() => setMobileOpen(false)}>
                      {mobileCtaLabel}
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
