import type { SolutionIconKey } from '@/lib/solutions'

/**
 * Specialisms: the named kinds of work inside each of the nine services (Shopify and WordPress under web development,
 * Android, iOS and Flutter under mobile, AWS, Azure and GCP under cloud, and so on). A service page shows its list
 * under "Specialisms", so a visitor looking for one specific thing can see it is covered.
 *
 * Keyed by service slug (lib/content.ts). A service with no entry simply shows no Specialisms section. The site
 * owner should confirm each item is something Ecom Therapy offers before launch; remove any that it does not.
 */
export interface Specialism {
  title: string
  text: string
  icon: SolutionIconKey
}

const SPECIALISMS: Record<string, Specialism[]> = {
  'web-development': [
    { title: 'Shopify stores', text: 'Storefronts, custom themes and app integrations on Shopify.', icon: 'bag' },
    { title: 'WordPress & WooCommerce', text: 'Custom themes, blocks, plugins and WooCommerce stores, kept secure and fast.', icon: 'globe' },
    { title: 'eCommerce platforms', text: 'Online stores with secure checkout, payment gateways and inventory sync.', icon: 'store' },
    { title: 'Landing pages & microsites', text: 'Focused pages built to convert, for a campaign or a launch.', icon: 'layout' },
    { title: 'Website revamp & migration', text: 'Redesign or move an existing site without losing the search rankings it has earned.', icon: 'refresh' },
    { title: 'PHP & Laravel back ends', text: 'Custom back ends, APIs and databases in PHP and Laravel.', icon: 'server' },
  ],
  'web-applications': [
    { title: 'SaaS platforms', text: 'Multi-tenant products with sign-up, billing and an admin console.', icon: 'cloud' },
    { title: 'Internal tools & admin panels', text: 'The back-office screens your team uses every day, built around your process.', icon: 'wrench' },
    { title: 'Customer & partner portals', text: 'Secure logins where customers and partners see orders, documents and status.', icon: 'users' },
    { title: 'Real-time dashboards', text: 'Live views of orders, usage or operations that update as things happen.', icon: 'chart' },
  ],
  'software-development': [
    { title: 'Enterprise software', text: 'Large, long-lived systems designed to be tested, documented and owned by your team.', icon: 'briefcase' },
    { title: 'API engineering', text: 'REST and GraphQL APIs with clear contracts, versioning and documentation.', icon: 'plug' },
    { title: 'Legacy modernisation', text: 'Move an ageing application to a current stack step by step, keeping it running.', icon: 'refresh' },
    { title: 'ERP development', text: 'Sales, stock, accounts and HR modules fitted to how your business works.', icon: 'boxes' },
    { title: 'CRM development', text: 'Pipelines, contacts and follow-ups tailored to your sales process.', icon: 'users' },
    { title: 'Full-stack cloud applications', text: 'Front end, back end and cloud infrastructure designed together.', icon: 'layers' },
  ],
  'devops-cloud': [
    { title: 'Amazon Web Services', text: 'Architecture, networking, containers and managed services on AWS.', icon: 'cloud' },
    { title: 'Microsoft Azure', text: 'Application hosting, identity and data services on Azure.', icon: 'cloud' },
    { title: 'Google Cloud', text: 'Compute, storage, analytics and managed Kubernetes on Google Cloud.', icon: 'cloud' },
    { title: 'Docker & Kubernetes', text: 'Containerised workloads, orchestration and zero-downtime releases.', icon: 'container' },
    { title: 'CI/CD pipelines', text: 'Automated build, test and deploy so every merge can ship safely.', icon: 'branch' },
    { title: 'Cloud migration & hardening', text: 'Move to the cloud and lock the environment down: access, secrets, backups.', icon: 'lock' },
    { title: 'Cloud cost optimisation', text: 'Right-size resources and remove waste so the bill matches the use.', icon: 'gauge' },
  ],
  'ai-ml-solutions': [
    { title: 'Agentic AI', text: 'Agents that plan, call your systems and finish multi-step tasks under clear guard rails.', icon: 'bot' },
    { title: 'Custom AI agents', text: 'Assistants grounded in your documents, data and rules for one specific job.', icon: 'brain' },
    { title: 'B2B AI automation', text: 'Lead qualification, CRM enrichment, invoice handling and similar routine flows.', icon: 'workflow' },
    { title: 'AI assistants & chatbots', text: 'Support and knowledge bots for your website, WhatsApp and team chat.', icon: 'message' },
    { title: 'Workflow automation', text: 'Connect separate tools so triggers, syncs and reports happen without retyping.', icon: 'cog' },
    { title: 'n8n automation', text: 'Self-hosted n8n workflows, custom nodes and webhook orchestration that keep data in your hands.', icon: 'plug' },
  ],
  'mobile-apps': [
    { title: 'Android apps', text: 'Native Kotlin and Java apps, Play Store publishing and push notifications.', icon: 'smartphone' },
    { title: 'iOS apps', text: 'Native Swift apps for iPhone and iPad, through to App Store release.', icon: 'smartphone' },
    { title: 'Flutter apps', text: 'One Flutter codebase with an expressive interface on Android and iOS.', icon: 'mobiles' },
    { title: 'React Native apps', text: 'Fast cross-platform apps that use native components and ship quickly.', icon: 'mobiles' },
    { title: 'Cross-platform apps', text: 'Shared business logic across platforms for a faster, more economical build.', icon: 'layers' },
    { title: 'Mobile consulting & store optimisation', text: 'Architecture reviews and app-store listing improvements for apps already live.', icon: 'rocket' },
  ],
  'ui-ux-design': [
    { title: 'Wireframing', text: 'Low-fidelity layouts that settle structure and flow before any visual design.', icon: 'pencil' },
    { title: 'Figma prototypes', text: 'Clickable, high-fidelity prototypes you can test with real users.', icon: 'pen' },
    { title: 'Design systems', text: 'Tokens, components and rules that keep a product consistent as it grows.', icon: 'palette' },
    { title: 'Usability testing', text: 'Short sessions with real users to find what confuses them, then fix it.', icon: 'test' },
    { title: 'Graphic & brand assets', text: 'Icons, illustrations and brand visuals that match the interface.', icon: 'sparkles' },
  ],
  'qa-security': [
    { title: 'Web application testing', text: 'Functional, regression and cross-browser checks on every release.', icon: 'globe' },
    { title: 'Mobile app testing', text: 'Testing on real Android and iOS devices across screen sizes and versions.', icon: 'smartphone' },
    { title: 'Usability testing', text: 'Checks that real users can complete the tasks the product exists for.', icon: 'test' },
    { title: 'Performance & load testing', text: 'Stress tests that show how the system behaves well beyond expected traffic.', icon: 'gauge' },
    { title: 'API testing', text: 'Contract, load and security checks on your endpoints, automated in the pipeline.', icon: 'plug' },
    { title: 'VAPT security testing', text: 'Vulnerability assessment and penetration testing, with a prioritised fix list.', icon: 'shield' },
  ],
}

export const specialismsFor = (slug: string): Specialism[] => SPECIALISMS[slug] ?? []
