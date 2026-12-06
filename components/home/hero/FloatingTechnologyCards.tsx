import type { CSSProperties } from 'react'

import { cn } from '@/lib/cn'

import { CARDS, cardPosition, type CardAnchor } from './orbitConfig'
import { TechLogo, TechLogoDefs } from './TechLogos'

const tierClass: Record<CardAnchor['tier'], string> = {
  core: '',
  tablet: 'max-md:hidden',
  desktop: 'max-lg:hidden',
}

const GLASS: CSSProperties = {
  background: 'linear-gradient(145deg, rgba(255,255,255,0.9) 0%, rgba(238,243,255,0.62) 100%)',
  border: '1px solid rgba(188,210,255,0.9)',
  boxShadow:
    '0 24px 46px -20px rgba(70,92,214,0.5), 0 6px 14px -8px rgba(70,92,214,0.25), inset 0 1px 0 rgba(255,255,255,0.95)',
}

/**
 * Glass technology panels floating on the orbits. Each one drifts on its own period and phase, so the
 * set never moves in unison. Position comes from the orbit it sits on (see orbitConfig).
 */
export default function FloatingTechnologyCards() {
  return (
    <>
      <TechLogoDefs />
      {CARDS.map((card, i) => {
        const { x, y } = cardPosition(card)
        return (
          <div
            key={card.key}
            className={cn('hero-card-in absolute lg:pointer-events-auto', tierClass[card.tier])}
            style={
              {
                left: x - card.size / 2,
                top: y - card.size / 2,
                width: card.size,
                height: card.size,
                '--in-delay': `${0.35 + i * 0.1}s`,
              } as CSSProperties
            }
          >
            <div className="h-full w-full transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.05]">
              <div
                className="hero-card-float relative flex h-full w-full items-center justify-center rounded-[26px] backdrop-blur-[6px]"
                style={
                  {
                    ...GLASS,
                    '--fy': `${card.fy}px`,
                    '--fr': `${card.fr}deg`,
                    '--dur': `${card.dur}s`,
                    '--delay': `${card.delay}s`,
                  } as CSSProperties
                }
              >
                {/* soft top-left sheen */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[26px]"
                  style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 42%)' }}
                />
                <TechLogo
                  tech={card.key}
                  className={cn('relative', card.key === 'cloud' ? 'h-[62%] w-[62%]' : 'h-[48%] w-[48%]')}
                />
              </div>
            </div>
          </div>
        )
      })}
    </>
  )
}
