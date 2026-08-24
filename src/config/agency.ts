/**
 * GenMedha.in 2.0 — brand, IA, and homepage content.
 * Facts only from the founder brief. No invented clients, logos, or results.
 */

export const AGENCY = {
  name: 'GenMedha',
  legalName: 'GenMedha Solutions Private Limited',
  tagline: 'Digital experiences, engineered for growth.',
  email: 'hello@genmedha.in',
  phone: '+91 99646 32700',
  sisterSite: {
    label: 'AI Division',
    href: 'https://genmedha.com',
    name: 'GenMedha.com',
  },
  offices: {
    registered: '#G1, Srisai Nilayam, Poranki, Vijayawada – 521137, Andhra Pradesh, India',
    corporate: '#G407, Satyanarayana Enclave, Madinaguda, Hyderabad – 500049, Telangana, India',
  },
} as const

export const CAPABILITIES = [
  {
    id: 'ai',
    index: '01',
    title: 'AI & Intelligent Systems',
    href: '/#ai',
    summary: 'Applications, agents, automation, and intelligent workflows — with deeper AI work on GenMedha.com.',
    leads: ['AI applications', 'Agents & automation', 'Integrations'],
  },
  {
    id: 'web',
    index: '02',
    title: 'Web Engineering',
    href: '/#web',
    summary: 'Next.js, React, headless CMS, APIs, and performance. WordPress when it is the right tool — not the brand.',
    leads: ['Next.js & React', 'Headless CMS', 'Migrations'],
  },
  {
    id: 'products',
    index: '03',
    title: 'Digital Products',
    href: '/#products',
    summary: 'SaaS, portals, dashboards, and internal tools — products with users, not brochure sites.',
    leads: ['Web apps & SaaS', 'Portals', 'Internal tools'],
  },
  {
    id: 'mobile',
    index: '04',
    title: 'Mobile Applications',
    href: '/#mobile',
    summary: 'iOS, Android, and cross-platform apps: commerce, auth, payments, and notifications.',
    leads: ['iOS & Android', 'Cross-platform', 'Mobile commerce'],
  },
  {
    id: 'commerce',
    index: '05',
    title: 'Commerce Engineering',
    href: '/#commerce',
    summary: 'Architecture first. Medusa, Shopify, WooCommerce, or custom — whichever the business can own.',
    leads: ['Medusa & headless', 'Shopify', 'WooCommerce'],
  },
  {
    id: 'growth',
    index: '06',
    title: 'Digital Transformation & Growth',
    href: '/#growth',
    summary: 'Strategy, modernization, integration, SEO, performance, analytics, and CRO — tied to outcomes.',
    leads: ['Modernization', 'SEO & performance', 'Analytics'],
  },
] as const

export const TECH_HIERARCHY = {
  contemporary: ['AI', 'Next.js', 'React', 'Digital products', 'Mobile', 'Headless commerce', 'Medusa'],
  established: ['Shopify', 'WooCommerce', 'WordPress'],
} as const

/** Confirmed experience only. Do not inflate. */
export const PROOF_POINTS = [
  {
    value: '10+',
    label: 'WooCommerce projects',
    context: 'Currently in delivery',
  },
  {
    value: '3–4',
    label: 'Medusa implementations',
    context: 'Solid, production work',
  },
  {
    value: 'Hundreds',
    label: 'Websites launched',
    context: 'Prior practice, records no longer held',
  },
  {
    value: '~90%',
    label: 'North American clients',
    context: 'Of that prior website work',
  },
] as const

export const COMMERCE_PLATFORMS = [
  {
    name: 'Medusa',
    href: '/platforms/medusa',
    body: 'Headless commerce you can own. Our flagship contemporary stack when the catalogue and operations justify it.',
  },
  {
    name: 'WooCommerce',
    href: '/platforms/woocommerce',
    body: 'Proven WordPress commerce. Deep practical experience — recommended when it is the honest fit, not the default.',
  },
  {
    name: 'Shopify',
    href: '/platforms/shopify',
    body: 'When speed-to-market and the app ecosystem win. Stay, extend, or leave — we model that choice.',
  },
  {
    name: 'Custom commerce',
    href: '/#commerce',
    body: 'Composable and custom architectures when a packaged platform would fight the business.',
  },
] as const

export const PROCESS_STEPS = [
  { n: '01', title: 'Discover', body: 'Goals, constraints, systems, and what “done” actually means.' },
  { n: '02', title: 'Strategy', body: 'Architecture, timeline, and the honest counter-case — including stay-put.' },
  { n: '03', title: 'Design', body: 'Interfaces and information that operators and customers can use.' },
  { n: '04', title: 'Build', body: 'Engineering with a stack you can inspect, extend, and own.' },
  { n: '05', title: 'Launch', body: 'Testing, cutover, and a go-live that has a rollback.' },
  { n: '06', title: 'Grow', body: 'Performance, iteration, and optional retainer — not a trap.' },
] as const

export const FOUNDERS = [
  {
    name: 'Siva Kola',
    role: 'Founder Director',
    bio: 'Previously ran a web development and digital marketing practice that designed, launched, and promoted hundreds of websites — the large majority for North American clients. After a break from entrepreneurship he consulted for multinational corporations on high-value technology work, then founded GenMedha Solutions Private Limited. Earlier project records are no longer available; the experience is.',
  },
  {
    name: 'Srini Dova',
    role: 'Founder Director',
    bio: 'International experience with multinational companies across countries — senior management, leadership, design, operations, strategy, and enterprise project execution. Together the founders combine entrepreneurial delivery with corporate-scale judgment.',
  },
] as const

export const WORK_PLACEHOLDERS = [
  {
    category: 'Medusa',
    title: 'Commerce implementation',
    note: 'Screenshot and public write-up forthcoming. 3–4 production implementations exist.',
  },
  {
    category: 'WooCommerce',
    title: 'Store in delivery',
    note: '10+ projects currently in delivery. Public case material will be added when clearance exists.',
  },
  {
    category: 'WordPress',
    title: 'Website engineering',
    note: 'Completed work will be shown here when it can be published. No invented clients.',
  },
  {
    category: 'Mobile',
    title: 'Application',
    note: 'Real mobile work will appear as it becomes available to show.',
  },
] as const
