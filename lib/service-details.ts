/**
 * Structured detail content for the dedicated Services pages (the carousel on /services and /services/[slug]).
 *
 * It sits beside lib/content.ts rather than inside it: that file is shared (the footer and the home page read it),
 * so the service names, slugs, descriptions, tags and highlights stay exactly as they were. Everything here is
 * derived from those existing entries (their descriptions, highlights and tags); there are no client names,
 * statistics, certifications or project results.
 */

export interface RelatedService {
  slug: string
  /** Why the two services belong together, in one short line. */
  reason: string
}

export interface ServiceDetails {
  /** Short label for the carousel card and the detail page header. */
  category: string
  /** What we build or deliver. */
  deliver: string[]
  /** Tools and platforms named in the service's existing description and highlights. */
  technologies: string[]
  /** What the work means for the business. */
  value: string[]
  useCases: string[]
  related: RelatedService[]
}

export const SERVICE_DETAILS: Record<string, ServiceDetails> = {
  'web-development': {
    category: 'Engineering',
    deliver: [
      'Marketing sites and content platforms',
      'Data-driven web platforms',
      'REST and GraphQL APIs',
      'CMS and third-party integrations',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'GraphQL'],
    value: [
      'Fast, accessible pages built for Core Web Vitals',
      'SEO-ready markup, so your content can be found',
      'A strictly typed codebase your team can extend',
    ],
    useCases: [
      'Company and product websites',
      'Content-managed marketing platforms',
      'Customer-facing, data-driven web platforms',
      'Performance and SEO improvements to an existing site',
    ],
    related: [
      { slug: 'ui-ux-design', reason: 'Prototypes and a design system before the build starts.' },
      { slug: 'web-applications', reason: 'For when a site grows into a product with accounts, billing and data.' },
      { slug: 'devops-cloud', reason: 'Every build ships with CI/CD; DevOps extends it to full cloud environments.' },
    ],
  },
  'web-applications': {
    category: 'Product',
    deliver: [
      'Multi-tenant SaaS platforms',
      'Admin dashboards and internal tools',
      'Authentication, billing and role-based access',
      'Real-time features',
    ],
    technologies: ['PostgreSQL', 'Supabase', 'Stripe', 'OAuth / SSO', 'WebSockets', 'REST / GraphQL'],
    value: [
      'Customer data isolated per tenant by design',
      'Billing and access control ready for paying customers',
      'One team from the Figma file to a live, scalable product',
    ],
    useCases: [
      'Multi-tenant SaaS products',
      'Analytics and reporting dashboards',
      'Internal tools for operations teams',
      'Customer and partner portals',
    ],
    related: [
      { slug: 'software-development', reason: 'Workflows, integrations and APIs behind the product.' },
      { slug: 'devops-cloud', reason: 'Scaling, observability and zero-downtime releases.' },
      { slug: 'ai-ml-solutions', reason: 'LLM and ML features built into the product.' },
      { slug: 'qa-security', reason: 'Test automation and OWASP review for multi-tenant apps.' },
    ],
  },
  'software-development': {
    category: 'Engineering',
    deliver: [
      'Enterprise software and API platforms',
      'Workflow and business-process automation',
      'ERP, CRM and payment integrations',
      'Legacy migration and data transformation',
    ],
    technologies: ['Python', 'Go', 'Node.js', 'Java', 'OpenAPI', 'Microservices'],
    value: [
      'Software shaped around your exact business logic',
      'Documented, testable code your team can own',
      'Microservice or monolith, right-sized for your scale',
    ],
    useCases: [
      'Internal enterprise systems',
      'Automating manual business processes',
      'Connecting ERP, CRM and payment systems',
      'Migrating a legacy system',
    ],
    related: [
      { slug: 'web-applications', reason: 'A user-facing product on top of the platform.' },
      { slug: 'devops-cloud', reason: 'Infrastructure and pipelines to run the services reliably.' },
      { slug: 'qa-security', reason: 'Integration tests, load tests and secure code review.' },
      { slug: 'maintenance', reason: 'Monitoring and patching once it is live.' },
    ],
  },
  'devops-cloud': {
    category: 'Infrastructure',
    deliver: [
      'AWS and GCP environments',
      'Containerised, auto-scaling workloads',
      'CI/CD pipelines with zero-downtime releases',
      'Logging, metrics and alerting',
    ],
    technologies: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'GitLab CI', 'Grafana', 'Datadog'],
    value: [
      'Releases that ship quickly without downtime',
      'Environments defined as code, so they are repeatable',
      'Observability, runbooks and cost optimisation',
    ],
    useCases: [
      'Moving workloads to AWS or GCP',
      'Containerising and orchestrating services',
      'Automating build and release pipelines',
      'Disaster recovery planning',
    ],
    related: [
      { slug: 'software-development', reason: 'The services and APIs the platform runs.' },
      { slug: 'qa-security', reason: 'Tests and security scans inside the pipeline.' },
      { slug: 'maintenance', reason: 'Ongoing monitoring, patching and incident response.' },
    ],
  },
  'ai-ml-solutions': {
    category: 'Intelligence',
    deliver: [
      'LLM integrations and RAG pipelines',
      'Computer vision and predictive models',
      'ML model serving APIs',
      'Evaluation and monitoring',
    ],
    technologies: ['LLMs', 'OpenAI', 'Anthropic', 'PyTorch', 'RAG', 'FastAPI', 'Triton'],
    value: [
      'AI that ships with evaluation, monitoring and fallback handling',
      'Quality you can benchmark, not only demo',
      'Drift detected and models retrained',
    ],
    useCases: [
      'Question answering over your own documents',
      'Image classification and computer vision',
      'Predictive analytics and anomaly detection',
      'LLM features inside an existing product',
    ],
    related: [
      { slug: 'software-development', reason: 'APIs and integrations that connect models to your systems.' },
      { slug: 'web-applications', reason: 'Product interfaces for AI features.' },
      { slug: 'devops-cloud', reason: 'Serving, scaling and monitoring models in production.' },
    ],
  },
  'mobile-apps': {
    category: 'Product',
    deliver: [
      'iOS and Android apps from one codebase',
      'Offline-first data sync',
      'Push notifications and in-app purchases',
      'Store submission and over-the-air updates',
    ],
    technologies: ['React Native', 'Flutter', 'iOS', 'Android', 'FCM', 'APNs'],
    value: [
      'One codebase for both platforms',
      'Native-quality feel, with access to camera, GPS and biometrics',
      'App Store and Play Store submission handled',
    ],
    useCases: [
      'Customer-facing mobile apps',
      'Subscription and in-app purchase products',
      'Offline-first field apps',
      'Companion apps for a web platform',
    ],
    related: [
      { slug: 'ui-ux-design', reason: 'Mobile flows and prototypes tested before development.' },
      { slug: 'web-applications', reason: 'A web back office and shared APIs for the app.' },
      { slug: 'qa-security', reason: 'Automated and security testing before store release.' },
      { slug: 'maintenance', reason: 'Monitoring and updates after launch.' },
    ],
  },
  'ui-ux-design': {
    category: 'Design',
    deliver: [
      'User research and journey maps',
      'Wireframes and Figma prototypes',
      'Component-based design systems',
      'Developer-ready handoff specs',
    ],
    technologies: ['Figma', 'Design systems', 'Prototyping', 'User research'],
    value: [
      'Tested with real users before development starts',
      'One consistent system, with less rework',
      'Accessibility audited to WCAG 2.1 AA',
    ],
    useCases: [
      'Designing a new product or feature',
      'Reworking a confusing user flow',
      'Building a shared design system',
      'Validating an idea with a prototype',
    ],
    related: [
      { slug: 'web-development', reason: 'Turns the design system into a fast, accessible site.' },
      { slug: 'web-applications', reason: 'Dashboards and SaaS interfaces built from the prototype.' },
      { slug: 'mobile-apps', reason: 'The same design language on iOS and Android.' },
    ],
  },
  'qa-security': {
    category: 'Assurance',
    deliver: [
      'Automated end-to-end test suites',
      'Load and stress testing',
      'OWASP Top 10 penetration testing',
      'Security findings reports with remediation guidance',
    ],
    technologies: ['Playwright', 'Cypress', 'OWASP', 'Snyk', 'Dependabot'],
    value: [
      'Regressions caught before they reach release',
      'Known vulnerabilities found and prioritised',
      'Clear remediation guidance, including a GDPR privacy review',
    ],
    useCases: [
      'Pre-launch testing and security review',
      'Adding test automation to a CI/CD pipeline',
      'Load testing ahead of a traffic peak',
      'Dependency and code security audits',
    ],
    related: [
      { slug: 'devops-cloud', reason: 'Runs the tests and scans in your pipeline.' },
      { slug: 'software-development', reason: 'Secure code review alongside the build.' },
      { slug: 'web-applications', reason: 'Testing for multi-tenant and access-control logic.' },
      { slug: 'maintenance', reason: 'Continuous dependency scanning and patch cycles.' },
    ],
  },
  maintenance: {
    category: 'Operations',
    deliver: [
      'Uptime and error monitoring with alerting',
      'Scheduled patching and dependency updates',
      'Incident triage and post-incident summaries',
      'Backups, performance reviews and engineering reports',
    ],
    technologies: ['PagerDuty', 'Opsgenie', 'Monitoring', 'Runbooks', 'SLAs'],
    value: [
      'Health monitoring and alerting to surface issues early',
      'Security patches applied on a schedule',
      'Clear SLAs and regular review calls',
    ],
    useCases: [
      'Post-launch support retainers',
      'Keeping dependencies and runtimes patched',
      'On-call handover and incident response',
      'Ongoing performance tuning',
    ],
    related: [
      { slug: 'devops-cloud', reason: 'The monitoring and infrastructure being maintained.' },
      { slug: 'qa-security', reason: 'Regular vulnerability scans and regression checks.' },
      { slug: 'software-development', reason: 'Small fixes and refinements within agreed scope.' },
    ],
  },
}

export const getServiceDetails = (slug: string): ServiceDetails | undefined => SERVICE_DETAILS[slug]

/** How the services combine on typical engagements, as ordered sequences of existing service slugs. */
export interface EngagementPath {
  title: string
  summary: string
  steps: string[]
}

export const ENGAGEMENT_PATHS: EngagementPath[] = [
  {
    title: 'Launch a SaaS product',
    summary: 'From validated designs to a monitored, supported live product.',
    steps: ['ui-ux-design', 'web-applications', 'devops-cloud', 'qa-security', 'maintenance'],
  },
  {
    title: 'Modernise a business system',
    summary: 'Replace or connect legacy systems, with safe delivery and ongoing care.',
    steps: ['software-development', 'devops-cloud', 'qa-security', 'maintenance'],
  },
  {
    title: 'Ship a mobile app',
    summary: 'Design, build and release to both stores from one codebase.',
    steps: ['ui-ux-design', 'mobile-apps', 'qa-security', 'maintenance'],
  },
  {
    title: 'Put AI into production',
    summary: 'Connect models to your systems and run them with monitoring.',
    steps: ['ai-ml-solutions', 'software-development', 'devops-cloud', 'maintenance'],
  },
]
