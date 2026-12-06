'use client'

import HeroVisual from '@/components/home/hero/HeroVisual'
import TechnologyHeroBackground from '@/components/home/hero/TechnologyHeroBackground'
import BlurText from '@/components/reactbits/BlurText'
import CountUp from '@/components/reactbits/CountUp'
import RotatingText from '@/components/reactbits/RotatingText'
import ShinyText from '@/components/reactbits/ShinyText'
import SplitText from '@/components/reactbits/SplitText'
import { Button } from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import { SITE_STATS } from '@/lib/stats'

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <TechnologyHeroBackground />

      <Container className="relative grid flex-1 items-center gap-2 pb-32 pt-32 lg:grid-cols-12 lg:gap-0 lg:pb-36 lg:pt-28">
        <div className="relative z-10 lg:col-span-7 lg:pr-6">
          <Reveal trigger="mount" distance={14} duration={0.7}>
            <span className="inline-flex items-center gap-3 rounded-full border border-line bg-white/80 px-4 py-2 shadow-stage backdrop-blur-md">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              <ShinyText
                text="Software engineering · Cloud · AI"
                color="#666666"
                shineColor="#000000"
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
                mainClassName="text-accent"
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

          <Reveal trigger="mount" delay={0.7} distance={18}>
            <dl
              data-testid="hero-stats"
              className="mt-10 grid max-w-[34rem] grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-7 sm:grid-cols-4 sm:gap-x-4 lg:mt-12 xl:max-w-[38rem] xl:gap-x-6"
            >
              {SITE_STATS.map((stat, i) => (
                <div key={stat.id} className="flex flex-col-reverse">
                  <dt className="mt-1.5 text-[0.8rem] leading-snug text-fg-muted sm:text-sm">{stat.label}</dt>
                  <dd className="flex items-baseline text-[2.2rem] font-semibold leading-none tracking-tight text-stage-ink sm:text-[2.4rem] xl:text-[2.7rem]">
                    <CountUp to={stat.to} duration={2.2} delay={0.9 + i * 0.12} />
                    <span aria-hidden className="text-accent">
                      {stat.suffix}
                    </span>
                    <span className="sr-only">{stat.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <HeroVisual className="mx-auto max-w-[680px] lg:-ml-[10%] lg:-mr-[5%] lg:max-w-none lg:w-auto" />
        </div>
      </Container>
    </section>
  )
}
