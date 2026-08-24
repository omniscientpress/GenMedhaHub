import { SERVICES, SITE, SOLUTIONS } from './content'

export interface NavLink {
  label: string
  href: string
  external?: boolean
}

export interface NavGroup {
  label: string
  href?: string
  items: NavLink[]
}

export type NavItem = NavLink | NavGroup

export function isNavGroup(item: NavItem): item is NavGroup {
  return 'items' in item
}

export const primaryNav: NavItem[] = [
  {
    label: 'Services',
    href: '/services',
    items: SERVICES.map((service) => ({ label: service.title, href: service.href })),
  },
  {
    label: 'Solutions',
    href: '/solutions',
    items: SOLUTIONS.map((solution) => ({ label: solution.title, href: solution.href })),
  },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
]

export interface FooterColumn {
  heading: string
  items: NavLink[]
}

export const footerColumns: FooterColumn[] = [
  {
    heading: 'Services',
    items: SERVICES.map((service) => ({ label: service.title, href: service.href })),
  },
  {
    heading: 'Solutions',
    items: SOLUTIONS.map((solution) => ({ label: solution.title, href: solution.href })),
  },
  {
    heading: 'Company',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Work', href: '/work' },
      { label: 'Insights', href: '/insights' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy', href: '/legal/privacy' },
    ],
  },
  {
    heading: 'Connect',
    items: [
      { label: 'Start a project', href: '/contact' },
      { label: SITE.email, href: `mailto:${SITE.email}` },
      { label: `${SITE.sister.label} — ${SITE.sister.name}`, href: SITE.sister.href, external: true },
    ],
  },
]
