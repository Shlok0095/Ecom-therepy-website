import {
  Brain,
  Cloud,
  Code2,
  Headphones,
  LineChart,
  Shield,
} from 'lucide-react'
import type { Service } from '../data/content'

const map = {
  code: Code2,
  cloud: Cloud,
  shield: Shield,
  brain: Brain,
  consult: LineChart,
  support: Headphones,
} as const

export function ServiceIcon({ service }: { service: Service }) {
  const Icon = map[service.icon]
  return <Icon className="h-6 w-6 text-neutral-200" strokeWidth={1.35} aria-hidden />
}
