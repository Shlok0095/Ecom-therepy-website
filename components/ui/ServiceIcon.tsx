import {
  Brain,
  Cloud,
  Code2,
  Layout,
  PenTool,
  ShieldCheck,
  Smartphone,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  'web-development': Code2,
  'web-applications': Layout,
  'software-development': Zap,
  'devops-cloud': Cloud,
  'ai-ml-solutions': Brain,
  'mobile-apps': Smartphone,
  'ui-ux-design': PenTool,
  'qa-security': ShieldCheck,
  maintenance: Wrench,
}

export default function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? Code2
  return <Icon className={className} strokeWidth={1.5} aria-hidden />
}
