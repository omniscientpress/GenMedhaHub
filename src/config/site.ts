/**
 * Build-time site configuration.
 */

export const announcementConfig = {
  enabled: false,
  message: '',
  href: '/',
  dismissKey: 'gmh-announcement-disabled',
} as const

export const ctaConfig = {
  headerLabel: 'Start a project',
  headerHref: '/contact',
  mobileLabel: 'Start a project',
  mobileHref: '/contact',
  mobileEventName: 'cta_click',
  mobileEventPayload: { action: 'book-call' },
} as const

export const siteConfig = {
  name: 'GenMedha',
  domain: 'genmedha.in',
  legacyDomain: 'genmedhahub.com',
  marketsStrip: 'India and international markets',
  marketsHref: '/',
  showTrustBadges: false,
} as const
