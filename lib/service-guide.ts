/**
 * Plain-language content for the service pages: what each service actually means for a business owner, how the work
 * runs, what to expect on delivery, and the questions buyers ask first.
 *
 * Written for non-technical readers. Technical detail (tools, capabilities) stays in lib/content.ts and
 * lib/service-details.ts, which the service page shows in its own "Technology" and "Capabilities" sections.
 *
 * Prices and timelines are NEVER typed into this copy. Use the tokens below; they are filled from lib/pricing.ts,
 * so a price changed there changes everywhere:
 *   {{from}}   the starting price, e.g. "₹24,999" or "₹4,999 per month"
 *   {{weeks}}  the entry package's indicative timeline, e.g. "2–3 weeks"
 */

import { entryPackage, startingPriceLabel } from '@/lib/pricing'

export interface GuideStep {
  title: string
  text: string
}

export interface GuideFaq {
  q: string
  a: string
}

export interface ServiceGuide {
  /** "What this actually means": a short headline and two short paragraphs in business language. */
  meaning: { headline: string; paragraphs: string[] }
  /** Who typically asks for it: helps a visitor recognise themselves. */
  goodFor: string[]
  /** How the work runs for this service, in order. */
  workflow: GuideStep[]
  /** Service-specific delivery notes, shown beside the common expectations. */
  deliveryNote: string
  faqs: GuideFaq[]
  /** The enquiry button on the service page, and the topic used in the WhatsApp message. */
  enquiry: { cta: string }
  /** Search snippet. The title is built from the service name and starting price; this is the description. */
  seoDescription: string
}

/** What every engagement includes. These are the delivery practices the Process and About pages already state. */
export const COMMON_DELIVERY = [
  { title: 'A working demo every two weeks', text: 'Work is delivered in two-week sprints, each closed with a demo you can click through.' },
  { title: 'Regular progress updates', text: 'Short written progress reports, so you always know where things stand.' },
  { title: 'You own what we build', text: 'The code, infrastructure and data are yours, documented and maintainable.' },
  { title: 'Clean handover', text: 'Documentation and a walkthrough at the end, so your team (or ours) can carry on.' },
] as const

export const SERVICE_GUIDE: Record<string, ServiceGuide> = {
  'web-development': {
    meaning: {
      headline: 'A website that works as hard as your sales team.',
      paragraphs: [
        'Customers check you out online before they call, buy or sign up. We design and build the website so it loads quickly, looks right on a phone, a tablet and a computer, and can be found on Google.',
        'Where you change content often, we add a simple editor so you do not have to wait for a developer to fix a typo.',
      ],
    },
    goodFor: ['A new business that needs a professional website', 'A company whose current site is slow or looks dated', 'A business that wants more enquiries from Google'],
    workflow: [
      { title: 'Understand', text: 'We learn what the site must achieve (enquiries, sales or credibility) and who it is for.' },
      { title: 'Plan', text: 'The page list, structure and content outline are agreed before any design begins.' },
      { title: 'Design', text: 'Mock-ups of the key pages, shown on phone and desktop, for your feedback.' },
      { title: 'Build', text: 'The site is built in two-week steps, with a live preview you can click through.' },
      { title: 'Test', text: 'Speed, mobile layouts, forms and basic security are checked before launch.' },
      { title: 'Launch & hand over', text: 'We take it live, set up the basics for Google, and hand over with a short guide.' },
    ],
    deliveryNote: 'Most websites are ready for review within the first sprint. Your content (text and photos) is the one thing that can change the timeline, so we agree who provides what at the start.',
    faqs: [
      { q: 'How much does a website cost?', a: 'Packages start from {{from}}, including GST. The price depends on the number of pages, design depth and features such as a content editor or integrations. We confirm a fixed quotation once we understand what you need.' },
      { q: 'How long does it take?', a: 'An entry-level business website typically takes {{weeks}}. Larger sites with more pages or custom features take longer; the timeline is agreed before work starts.' },
      { q: 'Will it work on mobile phones?', a: 'Yes. Every website we build is responsive: the layout adapts to phones, tablets and computers, and we test on all three.' },
      { q: 'Can I update the content myself?', a: 'On the Business and Advanced packages we include a content editor, so you can change text, images and pages without a developer. We show you how during handover.' },
      { q: 'Are hosting and the domain name included?', a: 'Hosting, the domain name and any paid third-party tools are billed separately at cost, because they are charged by the providers. We help you choose and set them up in your own name.' },
    ],
    enquiry: { cta: 'Enquire About Website Development' },
    seoDescription: 'Fast, mobile-friendly business websites built in India, with clear packages starting from {{from}} (GST included). Design, development, basic SEO and launch from one team.',
  },

  'web-applications': {
    meaning: {
      headline: 'Software your customers or team sign in to use.',
      paragraphs: [
        'A web application is a website that does work: people sign in, see their own information and take actions. Think of a customer portal, a booking system, a reporting dashboard or a subscription product (often called SaaS).',
        'We build all of it: the screens people use, the back end that stores data safely, sign-in and permissions, and billing if you charge for access.',
      ],
    },
    goodFor: ['A start-up turning an idea into a first working product', 'A company replacing spreadsheets with an internal tool', 'A business giving customers a self-service portal'],
    workflow: [
      { title: 'Define', text: 'We agree who will use it and the few actions that matter most.' },
      { title: 'Design', text: 'Clickable screens for each key task, tested with you before anything is built.' },
      { title: 'Build the core', text: 'A first working version with the essential features, shown every two weeks.' },
      { title: 'Add accounts & billing', text: 'Sign-in, roles and permissions, and subscription billing where you need it.' },
      { title: 'Test & secure', text: 'Automated tests, load checks and a security review before real users arrive.' },
      { title: 'Launch & grow', text: 'We deploy, monitor, and plan the next features with you.' },
    ],
    deliveryNote: 'We build the smallest useful version first (often called an MVP), so you can put it in front of real users early and decide what to add next from evidence rather than guesswork.',
    faqs: [
      { q: 'How much does a web application cost?', a: 'Packages start from {{from}}, including GST, for a focused first version. Cost grows with the number of user roles, screens, integrations and billing complexity. We give a scoped estimate after a short discovery conversation.' },
      { q: 'What is an MVP?', a: 'A minimum viable product is a first working version with only the features that matter most. It costs less, reaches users sooner and shows you what to build next.' },
      { q: 'Can the app take payments or subscriptions?', a: 'Yes. Subscription billing and payment gateways such as Stripe can be integrated. Gateway fees are charged by the provider and are separate from our price.' },
      { q: 'Will my customers\' data be kept separate and safe?', a: 'For multi-customer products we design data isolation in from the start, with role-based access and an activity log, and we run a security review before launch.' },
      { q: 'Who owns the software?', a: 'You do. The source code, infrastructure and data are yours, and we document them so they can be maintained by us or any other team.' },
    ],
    enquiry: { cta: 'Discuss Your Web Application' },
    seoDescription: 'Custom web applications and SaaS products: dashboards, customer portals and subscription platforms, with packages starting from {{from}} (GST included).',
  },

  'software-development': {
    meaning: {
      headline: 'Software built around the way your business actually works.',
      paragraphs: [
        'Ready-made tools make you adapt to them. Custom software does the opposite: it follows your process, so your team stops juggling spreadsheets, re-typing the same data and doing repeat tasks by hand.',
        'We scope the work with you, build it in stages, connect it to the systems you already use (accounts, CRM, payments) and hand it over documented.',
      ],
    },
    goodFor: ['A business running on spreadsheets and manual steps', 'A company that needs its systems to talk to each other', 'An organisation replacing an old system that is hard to change'],
    workflow: [
      { title: 'Map the process', text: 'We sit with the people who do the work and write down how it really runs today.' },
      { title: 'Scope & plan', text: 'A written scope, the order to build it in, and a clear estimate.' },
      { title: 'Build in stages', text: 'The most valuable part first, demonstrated every two weeks.' },
      { title: 'Connect your systems', text: 'Integrations with your existing software, such as accounting, CRM or payments.' },
      { title: 'Test with your team', text: 'Your own staff try real tasks before it goes live.' },
      { title: 'Launch & document', text: 'We go live in a controlled way and hand over full documentation.' },
    ],
    deliveryNote: 'Projects of this size are scoped in writing first. That scope is what the estimate and timeline are based on, so there are no surprises when the work starts.',
    faqs: [
      { q: 'How much does custom software cost?', a: 'Packages start from {{from}}, including GST, for a clearly bounded first scope. Because every business is different, larger systems are priced from a written scope instead of a fixed list price.' },
      { q: 'Why not just buy ready-made software?', a: 'If a ready-made product fits, use it; it is usually cheaper. Custom software makes sense when your process is unusual, when you outgrow off-the-shelf tools, or when you need systems to work together.' },
      { q: 'Can you connect to the software we already use?', a: 'Usually, yes. We build integrations with common ERP, CRM, accounting and payment systems, and we confirm what is possible during scoping.' },
      { q: 'Can you replace or migrate an old system?', a: 'Yes. We plan the move in stages, transform and check your existing data, and run old and new side by side where that lowers the risk.' },
      { q: 'What happens after launch?', a: 'You can maintain it with your own team, or put it on a maintenance plan with us for monitoring, updates and small improvements.' },
    ],
    enquiry: { cta: 'Talk to Us About Custom Software' },
    seoDescription: 'Custom business software, workflow automation and system integrations built in India, scoped in writing, with packages starting from {{from}} (GST included).',
  },

  'devops-cloud': {
    meaning: {
      headline: 'Software that runs reliably, and updates that ship safely.',
      paragraphs: [
        'Cloud infrastructure is the engine room where your application runs, on providers such as AWS or Google Cloud. DevOps is the set of tools that tests and releases new versions automatically, so updates go out without downtime and problems are spotted early.',
        'We set it up, document it, and, if you like, keep an eye on it afterwards.',
      ],
    },
    goodFor: ['A product whose releases are slow or risky', 'A business moving from a single server to the cloud', 'A team that wants to know about problems before customers do'],
    workflow: [
      { title: 'Review', text: 'We look at how your software is built, hosted and released today.' },
      { title: 'Design', text: 'A cloud layout sized for your traffic and budget, agreed before anything is created.' },
      { title: 'Set up as code', text: 'The environment is written down as code, so it can be rebuilt exactly, any time.' },
      { title: 'Automate releases', text: 'Every change is tested and released automatically, without taking the site down.' },
      { title: 'Add monitoring', text: 'Dashboards and alerts show health, speed and errors as they happen.' },
      { title: 'Hand over', text: 'Runbooks and a walkthrough, with ongoing support if you want it.' },
    ],
    deliveryNote: 'Cloud usage is billed to you directly by the provider. We design for sensible cost from the start and show you what to watch.',
    faqs: [
      { q: 'How much does cloud and DevOps work cost?', a: 'Packages start from {{from}}, including GST, for a one-off set-up. The cloud provider\'s own monthly charges for hosting and services are separate and depend on your usage.' },
      { q: 'AWS or Google Cloud?', a: 'We work with both and recommend based on your product, your team and cost, not habit. We explain the reasoning in plain terms.' },
      { q: 'Will moving to the cloud cause downtime?', a: 'We plan migrations to avoid it, using staged moves and a rollback plan. Where a short pause is unavoidable we agree the time with you first.' },
      { q: 'Can you look after it after set-up?', a: 'Yes. Monitoring, patching and incident response are available as a monthly maintenance plan.' },
      { q: 'Will we be locked in to you?', a: 'No. The environment is documented and defined as code in your own cloud account, so another team could take it over.' },
    ],
    enquiry: { cta: 'Ask About Cloud & DevOps' },
    seoDescription: 'Cloud set-up, automated releases and monitoring on AWS and Google Cloud for Indian businesses, with packages starting from {{from}} (GST included).',
  },

  'ai-ml-solutions': {
    meaning: {
      headline: 'Practical AI that saves time or answers questions.',
      paragraphs: [
        'We build AI that does a specific job: an assistant that answers customers from your own documents, automation that removes repetitive work, or a model that spots patterns in your data. We start from the problem, not the technology.',
        'AI can be wrong, so we build in testing, monitoring and a safe fallback, and we measure quality instead of relying on a good demo.',
      ],
    },
    goodFor: ['A business that wants an AI assistant trained on its own information', 'A team spending hours on repetitive document or data tasks', 'A product that wants to add a smart feature'],
    workflow: [
      { title: 'Pick the problem', text: 'We choose one task where AI clearly helps and agree how success is measured.' },
      { title: 'Check the data', text: 'We look at the information available and what must stay private.' },
      { title: 'Prototype', text: 'A working version on real examples, so you can judge it early.' },
      { title: 'Test quality', text: 'We score answers against a test set and tune until they are reliable enough.' },
      { title: 'Connect & launch', text: 'The AI is built into your app or workflow, with fallbacks for when it is unsure.' },
      { title: 'Monitor', text: 'We watch quality over time and update it as your data changes.' },
    ],
    deliveryNote: 'We run a small prototype first so you can see real results before committing to a larger build. Charges from AI providers for usage are separate and depend on volume.',
    faqs: [
      { q: 'How much does an AI project cost?', a: 'Packages start from {{from}}, including GST, for one narrow task, such as an FAQ assistant or a simple automation. An assistant that answers from your own documents costs more, and custom or predictive models are scoped and quoted from a written estimate, because effort varies widely.' },
      { q: 'Is my business data safe?', a: 'We discuss data handling before building anything. We can design so that sensitive information is kept out of third-party models where that is needed, and we only use the data the task requires.' },
      { q: 'Can AI give wrong answers?', a: 'Yes, any AI can. That is why we test against real examples, show sources where possible, and add a fallback so the system hands over to a person when it is not confident.' },
      { q: 'Do we need lots of data?', a: 'Not always. An assistant that answers from your documents works with the documents you already have. Custom prediction models need more, and we tell you honestly what is feasible.' },
      { q: 'What will it cost to run each month?', a: 'There are usually usage charges from the AI provider and hosting costs. We estimate these up front so you can budget.' },
    ],
    enquiry: { cta: 'Get an AI Project Estimate' },
    seoDescription: 'AI assistants, automation and machine-learning solutions for Indian businesses, built with testing and monitoring. Packages starting from {{from}} (GST included).',
  },

  'mobile-apps': {
    meaning: {
      headline: 'One app for iPhone and Android, built once.',
      paragraphs: [
        'We build mobile apps that run on both iPhone and Android from a single codebase. That keeps cost and maintenance down, while the app still feels natural on each phone and can use the camera, location, notifications and fingerprint or face unlock.',
        'We also handle the Apple App Store and Google Play submission, so you do not have to learn the process.',
      ],
    },
    goodFor: ['A business launching its first customer-facing app', 'A company giving field staff a mobile tool', 'A web product that needs a companion app'],
    workflow: [
      { title: 'Shape the idea', text: 'We agree the audience, the main screens and what the first version needs.' },
      { title: 'Design', text: 'A clickable prototype you can try on your own phone before development.' },
      { title: 'Build', text: 'The app is built in two-week steps; you install each version to test it.' },
      { title: 'Test on real phones', text: 'We test on a range of devices, including slower and older ones.' },
      { title: 'Submit to the stores', text: 'We prepare listings and handle the review process on both stores.' },
      { title: 'Launch & update', text: 'After release, fixes and improvements can reach users without a full re-release.' },
    ],
    deliveryNote: 'App store review takes its own time and is outside our control, so we plan a buffer for it. Apple and Google charge their own developer-account fees, which you pay directly.',
    faqs: [
      { q: 'How much does a mobile app cost?', a: 'Packages start from {{from}}, including GST, for a focused app on both iPhone and Android. Cost rises with the number of screens, user accounts, payments and integrations.' },
      { q: 'Do I need two separate apps?', a: 'No. We build one codebase that produces both an iPhone and an Android app, which saves cost and keeps them consistent.' },
      { q: 'Will it work without internet?', a: 'It can. We can build the app to keep working offline and sync when the connection returns. It is worth deciding early, as it affects design.' },
      { q: 'Do you publish it to the App Store and Play Store?', a: 'Yes, we prepare and submit it. The developer accounts are in your name, and the stores charge their own fees.' },
      { q: 'What about updates after launch?', a: 'Small fixes can often be sent to users quickly without a full store review. Ongoing updates and monitoring are available on a monthly plan.' },
    ],
    enquiry: { cta: 'Discuss Your Mobile App' },
    seoDescription: 'iPhone and Android app development from one codebase, with store submission included. Packages start from {{from}} (GST included).',
  },

  'ui-ux-design': {
    meaning: {
      headline: 'Design that people find easy to use.',
      paragraphs: [
        'UI is how a product looks; UX is how it feels to use. Good design means people find what they need, finish what they came to do and trust what they see. It also saves money, because mistakes are cheap to fix on a prototype and expensive to fix in finished software.',
        'We research your users, design the screens and test them with real people before any development starts.',
      ],
    },
    goodFor: ['A new product that needs a clear first design', 'An app or site where users get confused or drop off', 'A growing team that needs consistent design'],
    workflow: [
      { title: 'Learn about users', text: 'Conversations and research to understand what people need and where they struggle.' },
      { title: 'Map the journey', text: 'The steps people take, and the simplest path through them.' },
      { title: 'Sketch & wireframe', text: 'Quick low-detail layouts that are cheap to change.' },
      { title: 'Design the screens', text: 'Polished designs in Figma, in your brand, for phone and desktop.' },
      { title: 'Test the prototype', text: 'Real people try a clickable version, and we improve it from what we see.' },
      { title: 'Hand off', text: 'Design files and specifications ready for developers to build from.' },
    ],
    deliveryNote: 'You receive the Figma files, so the designs are yours to build with us or with any other developer.',
    faqs: [
      { q: 'How much does UI/UX design cost?', a: 'Packages start from {{from}}, including GST, for a small project such as a website or a few app screens. Price grows with the number of screens, the research involved and whether you need a full design system.' },
      { q: 'Can I get only the design and build it elsewhere?', a: 'Yes. We deliver developer-ready design files and notes, so any team can build from them.' },
      { q: 'What will I receive?', a: 'Wireframes, high-quality screen designs, a clickable prototype and, on larger packages, a reusable design system so everything stays consistent.' },
      { q: 'Do you test designs with real users?', a: 'Yes, on the packages that include it. Watching a few real users try the prototype uncovers problems no internal review will.' },
      { q: 'Is accessibility covered?', a: 'We design with accessibility in mind and, on the larger packages, review the result against WCAG 2.1 AA, the common standard.' },
    ],
    enquiry: { cta: 'Start a Design Conversation' },
    seoDescription: 'UI/UX design, prototypes and design systems for websites and apps in India. Packages starting from {{from}} (GST included), with developer-ready handoff.',
  },

  'qa-security': {
    meaning: {
      headline: 'Find the problems before your customers do.',
      paragraphs: [
        'Testing checks that your software works properly: every button, form and payment, on different devices, even under heavy traffic. Security testing goes further and looks for the weak points an attacker could use, such as exposed data or insecure logins.',
        'You get a clear written report of what we found, ranked by how serious it is, with guidance on how to fix it.',
      ],
    },
    goodFor: ['A business about to launch an app or website', 'A product that keeps breaking when new features are added', 'A company that must show customers its software has been security-tested'],
    workflow: [
      { title: 'Scope', text: 'We agree what will be tested, which devices and which risks matter most.' },
      { title: 'Plan the tests', text: 'A list of scenarios covering the journeys and weak points that matter.' },
      { title: 'Test', text: 'Manual testing for the human view, plus automated tests that can be re-run.' },
      { title: 'Security checks', text: 'Every package includes an automated vulnerability scan. The security packages add manual testing of common attack methods, following the OWASP Top 10.' },
      { title: 'Report', text: 'Findings ranked by seriousness, each with steps to fix it.' },
      { title: 'Re-check', text: 'After fixes, we confirm the problems are really gone.' },
    ],
    deliveryNote: 'We report and explain the issues and advise on fixes. Fixing them is separate work, which we can quote on request, or your own developers can do it.',
    faqs: [
      { q: 'How much does testing or a security audit cost?', a: 'Packages start from {{from}}, including GST, for a defined testing scope. Price depends on the size of the application, the number of user roles and how deep the security testing goes.' },
      { q: 'What is penetration testing?', a: 'It is a controlled, authorised attempt to break into your application the way an attacker would, so the weak points can be fixed before a real attack.' },
      { q: 'Will you fix the problems you find?', a: 'We give a clear report with prioritised fixes. We can carry out the fixes as a separate piece of work, or your own team can.' },
      { q: 'What is automated testing?', a: 'Software that re-runs your key user journeys every time something changes, so a new feature cannot quietly break an old one.' },
      { q: 'How long does it take?', a: 'A focused testing project typically takes {{weeks}}. The timeline depends on application size and is agreed up front.' },
    ],
    enquiry: { cta: 'Ask About Testing & Security' },
    seoDescription: 'Software testing, test automation and security audits (OWASP-aligned penetration testing) for Indian businesses, with packages from {{from}} (GST included).',
  },

  maintenance: {
    meaning: {
      headline: 'Keep your website or app healthy after launch.',
      paragraphs: [
        'Software needs looking after. Security updates arrive, services change, traffic grows and small things break. A maintenance plan means someone is watching, updating and fixing, so you are not scrambling when something goes wrong.',
        'Plans are monthly, with clear scope and regular review calls.',
      ],
    },
    goodFor: ['A business that does not have an in-house developer', 'A product that must stay online and secure', 'A team that wants predictable monthly costs for upkeep'],
    workflow: [
      { title: 'Take stock', text: 'We review your site or app, hosting and backups, and note anything at risk.' },
      { title: 'Set up monitoring', text: 'Alerts tell us when something is down or slow, often before you notice.' },
      { title: 'Update regularly', text: 'Security patches and software updates are applied on a schedule.' },
      { title: 'Back up & verify', text: 'Backups are taken and checked, so a restore actually works when needed.' },
      { title: 'Fix & improve', text: 'Bugs and small changes are handled within your plan.' },
      { title: 'Review', text: 'A regular summary of what was done, with recommendations.' },
    ],
    deliveryNote: 'Plans run month to month, so you are never locked in. Hosting, paid tools and larger new features are billed separately unless your plan says otherwise.',
    faqs: [
      { q: 'How much does maintenance cost?', a: 'Plans start from {{from}}, including GST. The right plan depends on how critical your system is and how much change you expect.' },
      { q: 'What is included?', a: 'Monitoring, scheduled updates and security patches, backups, fixes for problems, and a regular review. Each plan states exactly what it covers.' },
      { q: 'What if something breaks at a bad time?', a: 'Each plan sets out how we respond to incidents. We triage the problem, fix it, and send a short summary of what happened and how to prevent it.' },
      { q: 'Can you maintain software someone else built?', a: 'Often yes. We start with a review of the code and setup, and tell you honestly what we find before agreeing a plan.' },
      { q: 'Can I cancel?', a: 'Yes. Plans are monthly, so you can change or stop them.' },
    ],
    enquiry: { cta: 'Ask About Maintenance Plans' },
    seoDescription: 'Website, app and cloud maintenance with monitoring, security updates and backups, from {{from}} (GST included). Monthly plans, no lock-in.',
  },
}

export const getServiceGuide = (slug: string): ServiceGuide | undefined => SERVICE_GUIDE[slug]

/** Fills the {{from}} and {{weeks}} tokens from the pricing configuration. */
export function fillTokens(text: string, slug: string): string {
  return text
    .replaceAll('{{from}}', startingPriceLabel(slug))
    .replaceAll('{{weeks}}', entryPackage(slug)?.timeline ?? 'a few weeks')
}

/** The service's FAQs with prices and timelines filled in. Used by the page, and by its FAQ structured data. */
export const faqsFor = (slug: string): GuideFaq[] =>
  (getServiceGuide(slug)?.faqs ?? []).map((f) => ({ q: f.q, a: fillTokens(f.a, slug) }))
