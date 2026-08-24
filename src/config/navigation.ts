/**
 * GenMedha.in 2.0 information architecture.
 * Service and solution URLs that do not yet have dedicated pages hash to the homepage.
 */

import { CAPABILITIES, COMMERCE_PLATFORMS } from './agency'

export interface NavLink {
  label: string
  href: string
  external?: boolean
}

export interface NavGroup {
  label: string
  href?: string
  groups?: { heading: string; items: NavLink[] }[]
  items?: NavLink[]
}

export type NavItem = NavLink | NavGroup

export function isNavGroup(item: NavItem): item is NavGroup {
  return 'groups' in item || 'items' in item
}

export const primaryNav: NavItem[] = [
  {
    label: 'Services',
    href: '/#capabilities',
    items: CAPABILITIES.map((capability) => ({
      label: capability.title,
      href: capability.href,
    })),
  },
  {
    label: 'Solutions',
    href: '/#commerce',
    items: COMMERCE_PLATFORMS.map((platform) => ({
      label: platform.name,
      href: platform.href,
    })),
  },
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#leadership' },
  { label: 'Insights', href: '/insights' },
]

export interface FooterColumn {
  heading: string
  groups?: { heading: string; items: NavLink[] }[]
  items?: NavLink[]
}

export const footerColumns: FooterColumn[] = [
  {
    heading: 'Services',
    items: CAPABILITIES.map((capability) => ({
      label: capability.title,
      href: capability.href,
    })),
  },
  {
    heading: 'Solutions',
    items: COMMERCE_PLATFORMS.map((platform) => ({
      label: platform.name,
      href: platform.href,
    })),
  },
  {
    heading: 'Company',
    items: [
      { label: 'About', href: '/#leadership' },
      { label: 'Work', href: '/#work' },
      { label: 'Insights', href: '/insights' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy', href: '/legal/privacy' },
    ],
  },
  {
    heading: 'Connect',
    items: [
      { label: 'Start a project', href: '/contact' },
      { label: 'hello@genmedha.in', href: 'mailto:hello@genmedha.in' },
      { label: 'AI Division — genmedha.com', href: 'https://genmedha.com', external: true },
    ],
  },
]

export const breadcrumbFixtures = [
  [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#capabilities' },
    { label: 'Web Engineering', href: '/#web' },
  ],
  [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/#work' },
  ],
] as const
