export const brand = {
  name: 'ecom therepy',
  tagline: 'Engineering the Future, Today',
}

export type Service = {
  id: string
  title: string
  description: string
  icon: 'code' | 'cloud' | 'shield' | 'brain' | 'consult' | 'support'
  features: string[]
}

export const services: Service[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description:
      'Product-grade engineering for platforms, APIs, integrations, and internal systems — built for reliability, observability, and long-term maintainability.',
    icon: 'code',
    features: [
      'Discovery, domain modelling, and architecture',
      'Automated testing, CI/CD, and release governance',
      'Performance budgets and production telemetry',
      'Threat modelling embedded into delivery',
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps Engineering',
    description:
      'Design resilient cloud estates with infrastructure-as-code, progressive delivery, and operational excellence baked in from day one.',
    icon: 'cloud',
    features: ['Multi-cloud patterns (AWS/Azure/GCP)', 'Kubernetes & progressive delivery', 'IaC with reviewable pipelines', 'SRE practices: SLOs, error budgets, incident learning'],
  },
  {
    id: 'security',
    title: 'Cybersecurity & Compliance',
    description:
      'Reduce risk with pragmatic hardening, continuous assurance, and evidence generation aligned to the frameworks your customers expect.',
    icon: 'shield',
    features: ['Security architecture reviews', 'IAM, secrets, and supply-chain hygiene', 'Detection engineering support', 'Compliance mapping (SOC2/ISO-style controls)'],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning Solutions',
    description:
      'Ship AI features that survive production: evaluation harnesses, guardrails, monitoring, and privacy-aware data handling for real operators.',
    icon: 'brain',
    features: ['LLM integration & retrieval workflows', 'Offline + online evaluation', 'Human-in-the-loop approvals', 'Model monitoring and rollback strategy'],
  },
  {
    id: 'consulting',
    title: 'IT Consulting & Digital Strategy',
    description:
      'Clarify roadmaps, platform choices, and technical debt so investments translate into measurable velocity, stability, and cost control.',
    icon: 'consult',
    features: ['Executive-ready technical narratives', 'TCO modelling and vendor diligence', 'Modernisation sequencing', 'Program governance and quality gates'],
  },
  {
    id: 'managed',
    title: 'Managed IT Support & Maintenance',
    description:
      'Keep teams productive with proactive monitoring, disciplined change management, and clear escalation paths tuned to your organisation.',
    icon: 'support',
    features: ['24/7 monitoring options', 'Patching and endpoint hygiene', 'Service desk with SLAs', 'Runbooks and continuous improvement'],
  },
]

export type CaseStudy = {
  id: string
  slug: string
  title: string
  category: 'Web' | 'Cloud' | 'AI' | 'Security'
  tag: string
  headline: string
  challenge: string
  solution: string
  result: string
  image: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    slug: 'fintech-dashboard',
    title: 'FinTech Dashboard',
    category: 'AI',
    tag: 'FinTech',
    headline: 'AI-powered analytics platform',
    challenge: 'Leadership needed faster, defensible decisions across fragmented trading and risk signals.',
    solution: 'Built a governed analytics layer with model evaluation, lineage, and human-readable explanations for critical workflows.',
    result: '3× faster decision cycles in pilot squads (client-reported outcome).',
    image: 'https://picsum.photos/seed/fintechdash/1400/900',
  },
  {
    id: '2',
    slug: 'healthcare-portal',
    title: 'Healthcare Portal',
    category: 'Security',
    tag: 'Healthcare',
    headline: 'HIPAA-aligned patient management system',
    challenge: 'Rapid growth without compromising privacy, auditability, or clinical workflow speed.',
    solution: 'Zero-trust access patterns, encrypted workflows, immutable audit trails, and automated evidence exports for reviews.',
    result: '60% efficiency gain in administrative throughput (client-reported outcome).',
    image: 'https://picsum.photos/seed/healthportal/1400/900',
  },
  {
    id: '3',
    slug: 'ecommerce-scale',
    title: 'E-Commerce Scale-Up',
    category: 'Cloud',
    tag: 'Retail',
    headline: 'Cloud migration for 10M+ users',
    challenge: 'Seasonal spikes and global expansion exposed brittle capacity and deployment risk.',
    solution: 'Strangler migration, edge caching, autoscaling with guardrails, and chaos drills baked into release trains.',
    result: '99.99% uptime across peak season windows (client-reported outcome).',
    image: 'https://picsum.photos/seed/ecomscale/1400/900',
  },
  {
    id: '4',
    slug: 'smart-city-iot',
    title: 'Smart City IoT',
    category: 'Web',
    tag: 'Public Sector',
    headline: 'Real-time infrastructure monitoring',
    challenge: 'Operators needed unified telemetry across vendors with actionable alerting and secure remote access.',
    solution: 'Streaming ingestion, digital twins for critical assets, role-based access, and automated incident playbooks.',
    result: '$2M operational cost savings in year-one programme (client-reported outcome).',
    image: 'https://picsum.photos/seed/smartcity/1400/900',
  },
]

export const testimonials = [
  {
    id: 't1',
    quote:
      'The team treated reliability and security as product requirements — not late-stage surprises. Our launches finally feel boring in the best way.',
    name: 'Jordan Lee',
    role: 'VP Engineering',
    company: 'Northline Systems',
    rating: 5,
    avatar: 'https://picsum.photos/seed/t1/240/240',
    logo: 'https://picsum.photos/seed/logo1/120/40',
  },
  {
    id: 't2',
    quote:
      'From architecture reviews to on-call readiness, communication was executive-crisp. We shipped a regulated release on an aggressive timeline without heroics.',
    name: 'Priya Nair',
    role: 'Director of IT',
    company: 'Helio Logistics',
    rating: 5,
    avatar: 'https://picsum.photos/seed/t2/240/240',
    logo: 'https://picsum.photos/seed/logo2/120/40',
  },
  {
    id: 't3',
    quote:
      'They helped us modernize without freezing the business. The migration plan was cautious where it needed to be — and bold where it mattered.',
    name: 'Marcus Cole',
    role: 'CTO',
    company: 'VantaCare Health',
    rating: 5,
    avatar: 'https://picsum.photos/seed/t3/240/240',
    logo: 'https://picsum.photos/seed/logo3/120/40',
  },
]

export const marqueeBrands = ['Axiom Labs', 'Helio Logistics', 'Northline Systems', 'VantaCare', 'BlueHarbor Bank', 'Crestline Media', 'PulseGrid IoT', 'Silverline Retail']

export const team = [
  { id: 'p1', name: 'Alex Rivera', role: 'Managing Director', bio: 'Leads client programmes with a bias for measurable outcomes and calm execution under pressure.', img: 'https://picsum.photos/seed/team1/500/500' },
  { id: 'p2', name: 'Samira Khan', role: 'Head of Engineering', bio: 'Owns technical quality: architecture, delivery governance, and engineering culture at scale.', img: 'https://picsum.photos/seed/team2/500/500' },
  { id: 'p3', name: 'Chris Okonkwo', role: 'Principal Cloud Architect', bio: 'Designs resilient platforms with cost awareness and operability as first-class constraints.', img: 'https://picsum.photos/seed/team3/500/500' },
  { id: 'p4', name: 'Elena Vogt', role: 'Security Lead', bio: 'Brings adversarial thinking into everyday engineering — pragmatic, evidence-driven, collaborative.', img: 'https://picsum.photos/seed/team4/500/500' },
  { id: 'p5', name: 'Dev Patel', role: 'AI Practice Lead', bio: 'Ships applied AI with evaluation discipline and guardrails that survive real operators.', img: 'https://picsum.photos/seed/team5/500/500' },
  { id: 'p6', name: 'Morgan Ellis', role: 'Client Success', bio: 'Keeps stakeholders aligned with transparent plans, risks, and decisions — no surprises.', img: 'https://picsum.photos/seed/team6/500/500' },
]

export const milestones = [
  { year: '2018', title: 'Founded', body: 'A delivery-first consultancy focused on craft, clarity, and long-term maintainability.' },
  { year: '2020', title: 'Cloud & SRE', body: 'Scaled platform engineering practices: IaC, progressive delivery, and operational readiness.' },
  { year: '2022', title: 'Security & AI', body: 'Formalized security assessments and production-grade AI integration workflows.' },
  { year: '2025', title: 'Global delivery', body: 'Remote-first teams with shared playbooks, shared tooling, and shared accountability.' },
]

export const stats = [
  { label: 'Delivery squads', value: 42, suffix: '+' },
  { label: 'Countries served', value: 18, suffix: '' },
  { label: 'Mean client tenure', value: 4.6, suffix: ' yrs' },
]

export const values = [
  { title: 'Ownership', body: 'We stay until outcomes are measurable — not until the invoice is sent.' },
  { title: 'Clarity', body: 'Plain language, explicit trade-offs, and documented decisions your team can reuse.' },
  { title: 'Craft', body: 'We care about the details users feel: latency, accessibility, and operational ergonomics.' },
]
