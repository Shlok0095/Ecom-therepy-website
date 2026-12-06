'use client'

import HeroVisual from '@/components/home/hero/HeroVisual'
import TechnologyHeroBackground from '@/components/home/hero/TechnologyHeroBackground'
import BlurText from '@/components/reactbits/BlurText'
import RotatingText from '@/components/reactbits/RotatingText'
import ShinyText from '@/components/reactbits/ShinyText'
import SplitText from '@/components/reactbits/SplitText'
import { Button } from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <TechnologyHeroBackground />

      <Container className="relative grid flex-1 items-center gap-2 pb-32 pt-32 lg:grid-cols-12 lg:gap-0 lg:pb-36 lg:pt-28">
        <div className="relative z-10 lg:col-span-7 lg:pr-6">
          <Reveal trigger="mount" distance={14} duration={0.7}>
            <span className="inline-flex items-center gap-3 rounded-full border border-violet/20 bg-white/75 px-4 py-2 shadow-stage backdrop-blur-md">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-violet" />
              <ShinyText
                text="Software engineering · Cloud · AI"
                color="#5A6A85"
                shineColor="#7658E8"
                speed={3.2}
                className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.12em] sm:text-xs sm:tracking-[0.16em]"
              />
            </span>
          </Reveal>

          <h1 className="sr-only">Custom software for web, cloud and AI</h1>
          <div aria-hidden className="mt-7 text-fluid-hero text-stage-ink">
            <div>
              <SplitText
                tag="span"
                text="Custom software"
                splitType="chars"
                effect="rise"
                trigger="load"
                delay={26}
                duration={1}
                textAlign="left"
              />
            </div>
            <div className="flex flex-wrap items-baseline gap-x-[0.26em]">
              <SplitText
                tag="span"
                text="for"
                splitType="chars"
                effect="rise"
                trigger="load"
                delay={26}
                duration={1}
                textAlign="left"
              />
              <RotatingText
                texts={['web', 'cloud', 'AI']}
                effect="blur"
                rotationInterval={2800}
                mainClassName="text-violet"
              />
            </div>
          </div>

          <BlurText
            text="We design and deliver production applications, infrastructure and integrations, with security-led practices and clear ownership."
            animateBy="words"
            trigger="load"
            delay={55}
            className="mt-6 max-w-[34rem] text-fluid-lead text-stage-body"
          />

          <Reveal trigger="mount" delay={0.5} distance={18}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/contact" variant="primary" size="lg" tone="light">
                Contact us
              </Button>
              <Button href="/services" variant="secondary" size="lg" tone="light">
                View services
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <HeroVisual className="mx-auto max-w-[680px] lg:-ml-[10%] lg:-mr-[5%] lg:max-w-none lg:w-auto" />
        </div>
      </Container>
    </section>
  )
}
