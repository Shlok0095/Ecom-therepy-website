'use client'

import { Brain } from 'lucide-react'
import { useMemo, useSyncExternalStore, type ComponentType } from 'react'
import type { IconType } from 'react-icons'
import {
  SiGithubactions,
  SiGraphql,
  SiKubernetes,
  SiNextdotjs,
  SiPostgresql,
  SiPytorch,
  SiReact,
  SiTensorflow,
  SiTerraform,
  SiTypescript,
} from 'react-icons/si'

import { TechLogo } from '@/components/home/hero/TechLogos'
import { useSafeReducedMotion } from '@/components/home/useSafeReducedMotion'
import LogoLoop, { type LogoItem } from '@/components/reactbits/LogoLoop'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { TECH_STACK } from '@/lib/site'

type Tech = (typeof TECH_STACK)[number]
type Logo = ComponentType<{ className?: string }>

const brand = (Icon: IconType, color: string): Logo =>
  function BrandLogo({ className }) {
    return <Icon className={className} style={{ color }} />
  }

/** Official brand marks in their own colours; two generic ones (no single brand) use the site blue. */
const LOGOS: Record<Tech, Logo> = {
  React: ({ className }) => <TechLogo tech="react" className={className} />,
  'Next.js': brand(SiNextdotjs, '#000000'),
  TypeScript: brand(SiTypescript, '#3178C6'),
  'Node.js': ({ className }) => <TechLogo tech="node" className={className} />,
  Python: ({ className }) => <TechLogo tech="python" className={className} />,
  AWS: ({ className }) => <TechLogo tech="aws" className={className} />,
  Docker: ({ className }) => <TechLogo tech="docker" className={className} />,
  Kubernetes: brand(SiKubernetes, '#326CE5'),
  PostgreSQL: brand(SiPostgresql, '#4169E1'),
  GraphQL: brand(SiGraphql, '#E10098'),
  TensorFlow: brand(SiTensorflow, '#FF6F00'),
  PyTorch: brand(SiPytorch, '#EE4C2C'),
  'CI/CD': brand(SiGithubactions, '#2088FF'),
  LLMs: ({ className }) => <Brain className={className} style={{ color: '#7658E8' }} strokeWidth={1.6} />,
  'React Native': brand(SiReact, '#149ECA'),
  Terraform: brand(SiTerraform, '#844FBA'),
}

const ORDER: Tech[] = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Python',
  'AWS',
  'Docker',
  'Kubernetes',
  'PostgreSQL',
  'GraphQL',
  'TensorFlow',
  'PyTorch',
  'Terraform',
  'React Native',
  'CI/CD',
  'LLMs',
]

/** Every technology in lib/site, in the established display order. Anything added to TECH_STACK later follows. */
const ALL: Tech[] = [...ORDER, ...TECH_STACK.filter((t) => !ORDER.includes(t))]
const SPLIT = Math.ceil(ALL.length / 2)
const ROW_1 = ALL.slice(0, SPLIT)
const ROW_2 = ALL.slice(SPLIT)

/**
 * Pixels per second. The badges are smaller on phones, so the same pace would make the loop shorter than the
 * 35-55s the design calls for; a slightly slower drift below the md breakpoint keeps every viewport in range
 * (about 39-42s on phones, 38-47s from tablet up).
 */
const SPEED = 32
const SPEED_NARROW = 27

const NARROW_QUERY = '(max-width: 767px)'
const subscribeNarrow = (cb: () => void) => {
  const mq = window.matchMedia(NARROW_QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
/** Hydration-safe: the server (and the first client render) assume wide, then the real query takes over. */
const useIsNarrow = () =>
  useSyncExternalStore(subscribeNarrow, () => window.matchMedia(NARROW_QUERY).matches, () => false)

/**
 * One technology: its own logo on a neutral light badge (brand marks keep their own colours and stay legible),
 * a graphite pill, and a restrained hover: the border warms to violet, the name brightens and a faint sheen
 * crosses once. Hover is only emphasis: the name is always visible. `group-hover/item` is LogoLoop's own item
 * group, so the same states also apply to keyboard focus.
 */
function TechPill({ name }: { name: Tech }) {
  const Logo = LOGOS[name]
  return (
    <span className="relative flex h-12 items-center gap-2.5 overflow-hidden rounded-2xl border border-line bg-charcoal pl-2 pr-4 transition-[transform,border-color,background-color] duration-300 before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:bg-gradient-to-r before:from-transparent before:via-white/[0.09] before:to-transparent before:opacity-0 before:transition-[transform,opacity] before:duration-700 group-hover/item:-translate-y-0.5 group-hover/item:border-violet-soft/40 group-hover/item:bg-slate group-hover/item:before:translate-x-[420%] group-hover/item:before:opacity-100 group-focus-within/item:border-violet-soft/40 motion-reduce:transition-none sm:h-14 sm:gap-3 sm:pr-5 md:h-16">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-fg sm:h-9 sm:w-9 md:h-10 md:w-10">
        <Logo className="h-[18px] w-[18px] sm:h-5 sm:w-5 md:h-6 md:w-6" />
      </span>
      <span className="whitespace-nowrap text-[13px] font-medium text-fg-muted transition-colors duration-300 group-hover/item:text-fg sm:text-sm md:text-[0.95rem]">
        {name}
      </span>
    </span>
  )
}

const toLogos = (names: Tech[]): LogoItem[] => names.map((name) => ({ node: name, title: name, ariaLabel: name }))

/**
 * Home: the stack as two continuously drifting rows of technology badges (React Bits LogoLoop): the first moves
 * left, the second right, independently and at the same pace. Hover (or keyboard focus) pauses the row it is on,
 * and touch can drag a row. Under reduced motion the rows become a still, wrapped grid so every logo stays visible.
 */
export default function Technologies() {
  const reduce = useSafeReducedMotion()
  const row1 = useMemo(() => toLogos(ROW_1), [])
  const row2 = useMemo(() => toLogos(ROW_2), [])
  const narrow = useIsNarrow()
  const speed = narrow ? SPEED_NARROW : SPEED

  const renderItem = (item: LogoItem, key: React.Key) => (
    <TechPill key={key} name={('title' in item ? item.title : '') as Tech} />
  )

  return (
    <Section tone="base">
      <SectionHeading label="Technologies" title="The stack we build with." align="center">
        Proven tools across web, cloud and AI.
      </SectionHeading>

      <Reveal distance={20} className="mt-12">
        {reduce ? (
          <ul className="flex flex-wrap justify-center gap-3" aria-label="Technologies we build with">
            {ALL.map((name) => (
              <li key={name} className="group/item">
                <TechPill name={name} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            <LogoLoop
              logos={row1}
              direction="left"
              speed={speed}
              gap={14}
              logoHeight={24}
              fadeOut
              fadeOutWidth={0.1}
              renderItem={renderItem}
              ariaLabel="Technologies we build with, row 1 of 2"
            />
            <LogoLoop
              logos={row2}
              direction="right"
              speed={speed}
              gap={14}
              logoHeight={24}
              fadeOut
              fadeOutWidth={0.1}
              renderItem={renderItem}
              ariaLabel="Technologies we build with, row 2 of 2"
            />
          </div>
        )}
      </Reveal>
    </Section>
  )
}
