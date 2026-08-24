/** GenMedha.in 2.0 — site copy and IA. Refine per page during later reviews. */

export const SITE = {
  name: 'GenMedha',
  legalName: 'GenMedha Solutions Private Limited',
  tagline: 'Digital experiences, engineered for growth.',
  email: 'hello@genmedha.in',
  url: 'https://genmedha.in',
  sister: { label: 'AI Division', href: 'https://genmedha.com', name: 'genmedha.com' },
  offices: {
    registered: '#G1, Srisai Nilayam, Poranki, Vijayawada – 521137, Andhra Pradesh, India',
    corporate: '#G407, Satyanarayana Enclave, Madinaguda, Hyderabad – 500049, Telangana, India',
  },
  grievanceOfficer: {
    name: 'Srinivas Rao Dova',
    role: 'CEO',
    phone: '+91 99646 32700',
    email: 'hello@genmedha.in',
  },
} as const

export const SERVICES = [
  {
    slug: 'ai-intelligent-systems',
    index: '01',
    title: 'AI & Intelligent Systems',
    href: '/services/ai-intelligent-systems',
    card: 'Applications, agents, automation, and workflows inside real operations. Depth lives on genmedha.com.',
    lead: 'Applications, agents, automation, and workflows that sit inside real operations — not a demo that dies after the workshop.',
    body: 'GenMedha treats AI as a capability of the agency, not the whole company. We design and integrate intelligent systems where they earn their keep: internal tools, customer experiences, and operational workflows.\n\nDeeper AI products, agents, and emerging work live on genmedha.com. This page is the agency-side conversation: when AI belongs in a programme, how it connects to your stack, and how we keep it accountable.',
    forWhom: 'Teams that already have processes worth automating, data they can actually use, and a need to ship.',
  },
  {
    slug: 'web-engineering',
    index: '02',
    title: 'Web Engineering',
    href: '/services/web-engineering',
    card: 'Next.js, React, headless CMS, APIs, and performance. WordPress when it is the honest fit — not the brand.',
    lead: 'Fast, durable websites and web platforms — Next.js, React, headless CMS, APIs, and performance work that holds up in production.',
    body: 'We build modern web experiences as a default, and we still deliver WordPress when that is the honest commercial fit. WordPress is a tool we know. It is not the name of the firm.\n\nMigrations, rebuilds, and performance programmes sit here when the job is the site itself — not a full commerce replatform.',
    forWhom: 'Companies replacing a tired marketing site, moving off a legacy CMS, or launching a web platform that has to last.',
  },
  {
    slug: 'digital-products',
    index: '03',
    title: 'Digital Products',
    href: '/services/digital-products',
    card: 'SaaS, portals, dashboards, and internal tools. Products with users, not brochure sites.',
    lead: 'SaaS, portals, dashboards, and internal tools. Software people use every week — not a campaign microsite.',
    body: 'We design and engineer products with authentication, roles, APIs, and the operational layer. One team can carry the marketing site, the product, and the admin — so you are not integrating three vendors at go-live.',
    forWhom: 'Founders and operators who need software their teams will live in, not a one-off landing page.',
  },
  {
    slug: 'mobile-applications',
    index: '04',
    title: 'Mobile Applications',
    href: '/services/mobile-applications',
    card: 'iOS, Android, and cross-platform apps. A core practice, not a footnote.',
    lead: 'iOS, Android, and cross-platform apps. Customer apps, business apps, mobile commerce, payments, and notifications.',
    body: 'Mobile is a core GenMedha practice. It is not buried under web applications. If the product lives in someone’s pocket, it is specified, designed, and engineered as such — including the APIs and admin it depends on.',
    forWhom: 'Teams shipping a companion app, a field tool, or a customer experience that has to work on a phone.',
  },
  {
    slug: 'commerce-engineering',
    index: '05',
    title: 'Commerce Engineering',
    href: '/services/commerce-engineering',
    card: 'Medusa, Shopify, WooCommerce, or custom. Architecture first. You own the stack.',
    lead: 'Storefronts and operations you can own. Medusa, Shopify, WooCommerce, or custom — chosen for the business, not for a slide deck.',
    body: 'We help you decide stay, extend, or move. Then we build catalogue, cart, checkout, integrations, and the cutover if you are leaving a platform. Headless when the merchandising experience needs it. Coupled when it does not.\n\nWe are not a single-platform shop. We are the architecture partner.',
    forWhom: 'Brands whose catalogue, checkout, or operations have outgrown the current store — or who are choosing a stack for the first time.',
  },
  {
    slug: 'digital-transformation-growth',
    index: '06',
    title: 'Digital Transformation & Growth',
    href: '/services/digital-transformation-growth',
    card: 'Strategy, modernization, integration, SEO, performance, analytics, and CRO — tied to outcomes.',
    lead: 'Strategy, modernization, systems integration, SEO, performance, analytics, and CRO — connected to how the business actually runs.',
    body: 'Implementation without a growth plan is a launch that fades. Growth work without engineering is a report nobody can act on. This practice sits between the two: what to change, what to keep, and how to measure it after we ship.',
    forWhom: 'Leadership that needs a modernization path, not another slide that only recommends more slides.',
  },
] as const

export const SOLUTIONS = [
  {
    slug: 'medusa',
    title: 'Medusa',
    href: '/solutions/medusa',
    card: 'Headless commerce you can own. Strong when catalogue, operations, and ownership matter more than an app store.',
    body: 'We implement, migrate to, and run Medusa programmes as part of Commerce Engineering. Contemporary stack, you own the code and the data.',
  },
  {
    slug: 'shopify',
    title: 'Shopify',
    href: '/solutions/shopify',
    card: 'When speed-to-market and the app ecosystem win. Stay, extend, or leave — we help you choose.',
    body: 'Shopify is the right answer for many catalogues. We do not pretend otherwise. We also model when fees, checkout, or storefront limits mean it is time to extend with Hydrogen — or leave.',
  },
  {
    slug: 'woocommerce',
    title: 'WooCommerce',
    href: '/solutions/woocommerce',
    card: 'Proven WordPress commerce. Recommended when it is the honest fit, not because it is the default.',
    body: 'We have substantial practical experience with WooCommerce. We recommend it when WordPress is already the operating system of the brand, or when the commercial case is clear — not out of habit.',
  },
  {
    slug: 'headless-commerce',
    title: 'Headless commerce',
    href: '/solutions/headless-commerce',
    card: 'Storefront decoupled from the engine — Next.js against Medusa, Shopify, or custom APIs.',
    body: 'Used when the theme layer is the bottleneck. Not a religion. If a well-built coupled storefront meets the bar, we say stay coupled.',
  },
  {
    slug: 'custom-commerce',
    title: 'Custom commerce',
    href: '/solutions/custom-commerce',
    card: 'When a packaged platform would fight the business. Still with a launch plan and an owner.',
    body: 'Composable and custom architectures for catalogues and workflows that do not fit a packaged cart. We still ship with a cutover plan, not an open-ended rewrite.',
  },
] as const

export const PROCESS = [
  { n: '01', title: 'Discover', body: 'Goals, constraints, systems, and what “done” actually means.' },
  { n: '02', title: 'Strategy', body: 'Architecture, timeline, and the honest counter-case — including stay-put.' },
  { n: '03', title: 'Design', body: 'Interfaces and information that operators and customers can use.' },
  { n: '04', title: 'Build', body: 'Engineering on a stack you can inspect, extend, and own.' },
  { n: '05', title: 'Launch', body: 'Testing, cutover, and a go-live that has a rollback.' },
  { n: '06', title: 'Grow', body: 'Performance, iteration, and optional ongoing work — not a trap.' },
] as const

export const TECH = {
  contemporary: ['AI', 'Next.js', 'React', 'Digital products', 'Mobile', 'Headless commerce', 'Medusa'],
  established: ['Shopify', 'WooCommerce', 'WordPress'],
} as const

export const FOUNDERS = [
  {
    name: 'Siva Kola',
    role: 'Founder Director',
    bio: 'Previously operated a web development and digital marketing practice that designed, launched, and promoted hundreds of websites, the large majority for North American clients. After a break from entrepreneurship he consulted for multinational corporations on high-value technology work, then founded GenMedha Solutions Private Limited. Earlier project records from that practice are no longer held. The experience is part of how the company is run.',
  },
  {
    name: 'Srini Dova',
    role: 'Founder Director',
    bio: 'International experience with multinational companies across countries — senior management, leadership, design, operations, strategy, and enterprise project execution. Together the founders combine entrepreneurial delivery with corporate-scale judgment.',
  },
] as const

export const META = {
  homeTitle: 'Digital experiences, engineered for growth',
  homeDescription:
    'GenMedha designs, engineers, and grows digital businesses: websites, products, mobile apps, commerce platforms, and intelligent systems. A technology partner for companies in India and worldwide.',
} as const
