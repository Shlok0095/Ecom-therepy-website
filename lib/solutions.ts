import { services } from '@/lib/content'

/**
 * The offerings that sit beside the nine software services: five groups, each a page under /solutions/<slug>.
 * The /solutions index, the home page's "Beyond custom software" cards, the footer, the sitemap and the contact form
 * all read this one file, so adding a group or an item here is the only edit needed.
 *
 *   - No prices: these are quoted to scope (the page says so). Prices for the nine services stay in
 *     lib/pricing-data.ts and nothing here repeats them.
 *   - Every sentence is written for this site. The site owner asked for these facilities to be listed; they should
 *     confirm that Ecom Therapy offers each item before launch (remove any that it does not).
 *   - `icon` is a key into components/solutions/SolutionIcon.tsx, so this file stays plain data.
 */

export type SolutionIconKey =
  | 'search' | 'share' | 'target' | 'trending' | 'mail' | 'message' | 'sparkles' | 'workflow' | 'database' | 'chart'
  | 'transfer' | 'shield' | 'brain' | 'phone' | 'bot' | 'megaphone' | 'inbox' | 'bag' | 'clipboard' | 'qr' | 'send'
  | 'bed' | 'hotel' | 'building' | 'receipt' | 'briefcase' | 'cart' | 'timer' | 'users' | 'layers' | 'slider' | 'code'
  | 'pen' | 'bug' | 'cloud' | 'server' | 'palette' | 'globe' | 'store' | 'layout' | 'refresh' | 'gauge' | 'plug'
  | 'wrench' | 'headset' | 'boxes' | 'rocket' | 'phonecall' | 'container' | 'branch' | 'lock' | 'cog' | 'pencil'
  | 'smartphone' | 'mobiles' | 'test' | 'grad' | 'star' | 'activity'

export interface SolutionItem {
  /** Anchor on the group page (#id) and the key used by links from the index. */
  id: string
  title: string
  text: string
  /** Three short things it covers. */
  points: [string, string, string]
  icon: SolutionIconKey
}

export interface SolutionGroup {
  slug: string
  number: string
  title: string
  /** One line, used on cards and as the page's promise. */
  short: string
  /** One paragraph under the page title. */
  intro: string
  icon: SolutionIconKey
  /** Heading above the item grid, e.g. "What we set up". */
  itemsHeading: string
  items: SolutionItem[]
  /** Staffing only: roles that can be added to a team. */
  roles?: { title: string; text: string; icon: SolutionIconKey }[]
  /** Staffing only: skills the roles cover. */
  skills?: { group: string; names: string[] }[]
  stepsHeading: string
  steps: { title: string; text: string }[]
}

export const solutionGroups: SolutionGroup[] = [
  {
    slug: 'digital-marketing',
    number: '01',
    title: 'Digital Marketing',
    short: 'Search, social and paid campaigns tied to enquiries you can measure.',
    intro:
      'Traffic is only useful if it turns into conversations. We plan search, social and paid channels together, set up the tracking first, and report on leads and cost per lead rather than clicks.',
    icon: 'megaphone',
    itemsHeading: 'What we run',
    items: [
      {
        id: 'seo',
        title: 'Search engine optimisation',
        text: 'Technical fixes, on-page work and authority building so the right pages show up for the searches your customers make.',
        points: ['Technical SEO and structured data', 'On-page and content optimisation', 'Local SEO and link building'],
        icon: 'search',
      },
      {
        id: 'social-media',
        title: 'Social media marketing',
        text: 'Content calendars, short-form video and community replies on the channels your audience actually uses.',
        points: ['Instagram, LinkedIn, Facebook, YouTube', 'Creatives and video reels', 'Audience retargeting'],
        icon: 'share',
      },
      {
        id: 'search-ads',
        title: 'Search engine marketing',
        text: 'Google Ads search and display campaigns built around qualified enquiries and a cost per lead you can track.',
        points: ['Search and display campaigns', 'Conversion tracking', 'Landing-page A/B tests'],
        icon: 'target',
      },
      {
        id: 'performance',
        title: 'Performance marketing & paid ads',
        text: 'Paid campaigns managed against a target return, with budget moved towards whatever is working.',
        points: ['Budget and bid management', 'Creative testing', 'Weekly reporting'],
        icon: 'trending',
      },
      {
        id: 'email',
        title: 'Email marketing',
        text: 'Newsletters, onboarding and win-back sequences that are segmented, designed and measured.',
        points: ['List segmentation and clean-up', 'Automated sequences', 'Open, click and revenue reports'],
        icon: 'mail',
      },
      {
        id: 'sms-whatsapp',
        title: 'SMS & WhatsApp marketing',
        text: 'Opted-in broadcasts and automated follow-ups on the channels customers read first.',
        points: ['Template set-up and broadcasts', 'Triggered follow-ups', 'Delivery and reply reports'],
        icon: 'message',
      },
      {
        id: 'ai-marketing',
        title: 'AI-enabled marketing',
        text: 'Generative AI for copy and creative variants, with automated bidding rules and clear attribution reports.',
        points: ['Copy and creative variations', 'Automated bidding rules', 'Multi-touch attribution'],
        icon: 'sparkles',
      },
    ],
    stepsHeading: 'How a campaign runs',
    steps: [
      { title: 'Audit and goals', text: 'We review your site, channels and past results, then agree what a good lead is and what one may cost.' },
      { title: 'Tracking and plan', text: 'Analytics and conversion tracking go in first, followed by a channel plan and a content or ad calendar.' },
      { title: 'Launch and optimise', text: 'Campaigns go live in stages. Budgets and creatives are adjusted weekly against the numbers.' },
      { title: 'Report and refine', text: 'A plain monthly report shows leads, cost per lead and what we will change next.' },
    ],
  },
  {
    slug: 'data-engineering',
    number: '02',
    title: 'Data Engineering & Analytics',
    short: 'Pipelines, warehouses and dashboards that turn scattered data into decisions.',
    intro:
      'Most businesses already hold the answers in spreadsheets, apps and databases that never talk to each other. We connect them, clean them, and put the results in front of the people who decide.',
    icon: 'database',
    itemsHeading: 'What we build',
    items: [
      {
        id: 'pipelines',
        title: 'Data pipelines',
        text: 'Reliable ETL and ELT jobs that move data from your apps, files and APIs to where it is used.',
        points: ['Batch and streaming ingestion', 'Validation and automatic retries', 'Monitoring and alerts'],
        icon: 'workflow',
      },
      {
        id: 'warehouse',
        title: 'Warehouses & data lakes',
        text: 'A single, well-modelled home for your data on the cloud platform you already use or the one that fits best.',
        points: ['Warehouse and lake design', 'Models built for reporting', 'Cost-aware storage'],
        icon: 'database',
      },
      {
        id: 'dashboards',
        title: 'Dashboards & reporting',
        text: 'Clear dashboards and scheduled reports for owners, sales, operations and finance.',
        points: ['KPI dashboards', 'Scheduled email reports', 'Views each team can filter'],
        icon: 'chart',
      },
      {
        id: 'integration',
        title: 'Data integration & migration',
        text: 'Moving from spreadsheets or an older system to a new one without losing history.',
        points: ['Legacy and spreadsheet imports', 'SaaS and API connectors', 'Reconciliation checks'],
        icon: 'transfer',
      },
      {
        id: 'quality',
        title: 'Data quality & governance',
        text: 'Checks, ownership and access rules, so everyone trusts the number on the screen.',
        points: ['Automated quality checks', 'Role-based access', 'Audit trails and lineage'],
        icon: 'shield',
      },
      {
        id: 'ml-ready',
        title: 'ML-ready data',
        text: 'Clean, versioned datasets prepared for the AI and machine-learning work built on top of them.',
        points: ['Feature tables and training sets', 'Feeds for model serving', 'Drift and quality monitoring'],
        icon: 'brain',
      },
    ],
    stepsHeading: 'How we approach it',
    steps: [
      { title: 'Source review', text: 'We list where your data lives, who owns it and which decisions it should support.' },
      { title: 'Model and design', text: 'We design the pipeline and the reporting model before any code is written, and agree it with you.' },
      { title: 'Build and test', text: 'Pipelines are built in small slices, each tested against numbers you already trust.' },
      { title: 'Hand over and monitor', text: 'You receive documentation, alerts and a walkthrough, with support if you want it.' },
    ],
  },
  {
    slug: 'messaging-automation',
    number: '03',
    title: 'Business Messaging & Automation',
    short: 'WhatsApp, RCS, voice and social automation with shared inboxes and campaigns.',
    intro:
      'Customers reply where they already spend time. We connect your business to those channels, automate the routine replies, and give your team one place to handle the rest.',
    icon: 'message',
    itemsHeading: 'What we set up',
    items: [
      {
        id: 'whatsapp-business-api',
        title: 'WhatsApp Business API',
        text: 'Template messaging, catalogues and two-way support on the WhatsApp Business Platform.',
        points: ['Number onboarding and templates', 'Catalogue and order messages', 'Chatbot with agent hand-off'],
        icon: 'message',
      },
      {
        id: 'rcs',
        title: 'RCS business messaging',
        text: 'Rich cards, carousels and quick replies inside the native Android messaging app.',
        points: ['Rich cards and carousels', 'Suggested replies', 'SMS fallback'],
        icon: 'smartphone',
      },
      {
        id: 'cloud-ivr',
        title: 'Cloud IVR',
        text: 'Cloud telephony with menus, call routing and recording, without office hardware.',
        points: ['Menu and routing flows', 'Call recording and logs', 'Missed-call follow-up'],
        icon: 'phonecall',
      },
      {
        id: 'facebook-automation',
        title: 'Facebook automation',
        text: 'Messenger auto-replies and comment-to-message flows that capture leads from your page.',
        points: ['Messenger auto-replies', 'Comment-to-message flows', 'Leads sent to your CRM'],
        icon: 'bot',
      },
      {
        id: 'instagram-automation',
        title: 'Instagram automation',
        text: 'Replies to DMs, comments and story mentions, with a clean hand-off to your team.',
        points: ['DM and comment replies', 'Story-mention handling', 'Hand-off to a person'],
        icon: 'bot',
      },
      {
        id: 'chatbot-builder',
        title: 'No-code chatbot builder',
        text: 'A visual builder so your own team can create and edit conversation flows without writing code.',
        points: ['Drag-and-drop flows', 'Keyword and button triggers', 'Drop-off analytics'],
        icon: 'cog',
      },
      {
        id: 'campaigns',
        title: 'Campaigns & broadcasts',
        text: 'Segmented message campaigns with scheduling, personalisation and honest delivery reports.',
        points: ['Audience segments', 'Scheduling', 'Delivery and reply reports'],
        icon: 'megaphone',
      },
      {
        id: 'shared-inbox',
        title: 'Unified shared inbox',
        text: 'One inbox for every channel, with assignment, notes and saved replies for the whole team.',
        points: ['Assign and route chats', 'Internal notes and tags', 'Response-time tracking'],
        icon: 'inbox',
      },
      {
        id: 'commerce',
        title: 'E-commerce on chat',
        text: 'Browse, cart and order over chat or the web, tied to your catalogue and payment links.',
        points: ['Product catalogue', 'Order status updates', 'Payment links'],
        icon: 'bag',
      },
      {
        id: 'forms',
        title: 'Form builder studio',
        text: 'Shareable forms and surveys whose answers go straight to your CRM or a sheet.',
        points: ['Drag-and-drop fields', 'Conditional questions', 'Webhook and export'],
        icon: 'clipboard',
      },
      {
        id: 'reviews',
        title: 'Reviews link & QR',
        text: 'A short link and printable QR that make leaving a review quick, with suggested wording the customer can edit.',
        points: ['Custom QR and short link', 'Suggested review text', 'Tracking per outlet'],
        icon: 'qr',
      },
      {
        id: 'bulk-sms',
        title: 'Bulk SMS software',
        text: 'Promotional and transactional SMS with templates, sender IDs and delivery reports.',
        points: ['Template and sender management', 'Scheduling and personalisation', 'Delivery reports and API'],
        icon: 'send',
      },
    ],
    stepsHeading: 'How we roll it out',
    steps: [
      { title: 'Use cases and channels', text: 'We agree which conversations to automate, which stay human, and which channels carry them.' },
      { title: 'Set-up and approvals', text: 'Accounts, numbers and message templates are set up and submitted for the channel’s approval.' },
      { title: 'Flows and integrations', text: 'We build the flows and connect them to your CRM, store or sheets so nothing is retyped.' },
      { title: 'Launch and tune', text: 'We watch real conversations for the first weeks and adjust replies, routing and templates.' },
    ],
  },
  {
    slug: 'industry-software',
    number: '04',
    title: 'Industry Software',
    short: 'Management systems for stays, retail and residential communities, fitted to how you run.',
    intro:
      'Some businesses run on the same handful of workflows. We start from proven building blocks for each, then configure and extend them to your rules, so you do not begin from a blank page.',
    icon: 'building',
    itemsHeading: 'Systems we build and adapt',
    items: [
      {
        id: 'pg-hostel',
        title: 'PG & hostel management',
        text: 'Rooms, beds, tenants and rent in one system, for paying guests, hostels and co-living.',
        points: ['Rooms, beds and tenants', 'Rent, deposits and reminders', 'Complaints and notices'],
        icon: 'bed',
      },
      {
        id: 'hotel-resort',
        title: 'Hotel & resort management',
        text: 'Reservations, front desk, billing and housekeeping for hotels, resorts and serviced apartments.',
        points: ['Reservations and availability', 'Check-in, billing, housekeeping', 'Occupancy and revenue reports'],
        icon: 'hotel',
      },
      {
        id: 'apartment-society',
        title: 'Apartment & society management',
        text: 'Residents, maintenance billing and day-to-day communication for apartment communities.',
        points: ['Flats, residents, dues', 'Visitor and complaint logs', 'Notices and amenity booking'],
        icon: 'building',
      },
      {
        id: 'retail-pos',
        title: 'Retail POS billing',
        text: 'Fast counter billing with stock, tax and returns for shops and small chains.',
        points: ['Barcode billing', 'Stock, GST and returns', 'Daily sales reports'],
        icon: 'receipt',
      },
      {
        id: 'business-erp',
        title: 'Business management ERP',
        text: 'Sales, purchasing, inventory and accounts on one platform, with roles for every team.',
        points: ['Sales, purchase, inventory', 'Accounts and GST', 'Role-based access and reports'],
        icon: 'briefcase',
      },
      {
        id: 'supermarket-app',
        title: 'Supermarket mobile app',
        text: 'A shopping app for your store: catalogue, offers, cart and delivery slots, in sync with the counter.',
        points: ['Catalogue and offers', 'Cart, slots and delivery', 'Orders synced with POS or ERP'],
        icon: 'cart',
      },
    ],
    stepsHeading: 'How we adapt it to you',
    steps: [
      { title: 'Walk through operations', text: 'We watch how a day actually runs, from the front desk or counter to the back office.' },
      { title: 'Configure and extend', text: 'The base system is set up to your rules, and anything missing is built as an extension.' },
      { title: 'Migrate and train', text: 'Your existing records are imported and checked, and your staff are trained on real data.' },
      { title: 'Go live and support', text: 'We stay close through the first weeks, then continue under a support plan if you want one.' },
    ],
  },
  {
    slug: 'it-staff-augmentation',
    number: '05',
    title: 'IT Staff Augmentation',
    short: 'Add developers, designers, testers and DevOps engineers to your team for as long as you need them.',
    intro:
      'When the roadmap is bigger than the team, hiring is slow. We place engineers who join your standups, your tools and your repositories, and we adjust the team as the work changes.',
    icon: 'users',
    itemsHeading: 'Ways to engage',
    items: [
      {
        id: 'short-term',
        title: 'Short-term augmentation',
        text: 'Engineers for a launch, a sprint crunch or seasonal demand, without a long commitment.',
        points: ['Start quickly on urgent work', 'Fixed-length engagements', 'Clean exit and handover'],
        icon: 'timer',
      },
      {
        id: 'team-extension',
        title: 'Long-term team extension',
        text: 'People who stay with your product, keep its context and work as part of your team.',
        points: ['Continuity on your codebase', 'Your tools and rituals', 'Regular check-ins with us'],
        icon: 'users',
      },
      {
        id: 'dedicated-team',
        title: 'Dedicated project teams',
        text: 'A cross-functional group of developers, QA, a designer and a lead, run to your roadmap.',
        points: ['Developers and QA', 'UI/UX designer', 'A technical lead'],
        icon: 'layers',
      },
      {
        id: 'specialists',
        title: 'Specialist expertise',
        text: 'Specialists in AI and machine learning, data platforms and cloud, for as long as you need them.',
        points: ['AI and machine learning', 'Data engineering', 'Cloud and DevOps'],
        icon: 'brain',
      },
      {
        id: 'on-demand',
        title: 'On-demand scaling',
        text: 'Grow or shrink the team as milestones change, instead of hiring for the peak.',
        points: ['Add people as scope grows', 'Reduce as work completes', 'One point of contact'],
        icon: 'slider',
      },
    ],
    roles: [
      { title: 'Web developers', text: 'Front-end, back-end and full-stack engineers for any mainstream framework.', icon: 'code' },
      { title: 'UI/UX designers', text: 'Designers who craft interfaces and improve how a product feels to use.', icon: 'pen' },
      { title: 'Software testers', text: 'QA engineers who test code, catch defects early and protect each release.', icon: 'bug' },
      { title: 'DevOps engineers', text: 'Pipelines, cloud set-up and monitoring so releases are smooth and downtime is short.', icon: 'cloud' },
      { title: 'Mobile developers', text: 'iOS, Android and cross-platform engineers for fast, polished apps.', icon: 'mobiles' },
      { title: 'Customer-experience specialists', text: 'People who make support and user journeys clearer and more engaging.', icon: 'headset' },
    ],
    skills: [
      { group: 'Front end', names: ['JavaScript', 'React', 'Angular', 'Vue.js', 'TypeScript', 'Next.js'] },
      { group: 'Back end', names: ['Node.js', 'Express', 'Django', 'Ruby on Rails', 'ASP.NET', 'Spring Boot'] },
      { group: 'Databases', names: ['MySQL', 'SQL Server', 'PostgreSQL', 'MongoDB', 'SQLite', 'Oracle', 'Redis'] },
    ],
    stepsHeading: 'How staffing works',
    steps: [
      { title: 'Requirement call', text: 'We learn your goals, stack and the skills and seniority you need.' },
      { title: 'Shortlist and assessment', text: 'We match engineers to the brief and assess their skills before anyone is put forward.' },
      { title: 'Interview and fit', text: 'You meet the shortlist. We check technical depth, communication and fit with your team.' },
      { title: 'Onboarding and check-ins', text: 'We handle onboarding, then check in regularly so the engagement stays on track.' },
    ],
  },
]

export const getSolutionBySlug = (slug: string) => solutionGroups.find((g) => g.slug === slug)

/** Titles of everything the contact form can be about: the nine services, then the five solution groups. */
export const enquiryTopics = (): string[] => [...services.map((s) => s.title), ...solutionGroups.map((g) => g.title)]
