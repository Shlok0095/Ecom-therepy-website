'use client'

import DecryptedText from '@/components/reactbits/DecryptedText'
import { Button } from '@/components/ui/Button'
import PageBackdrop from '@/components/ui/PageBackdrop'
import Reveal from '@/components/ui/Reveal'

export default function NotFoundView() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-32 text-center">
      <PageBackdrop />
      <p aria-hidden className="text-[clamp(6rem,20vw,13rem)] font-bold leading-none tracking-tight text-black/[0.06]">
        <DecryptedText text="404" animateOn="view" speed={60} sequential revealDirection="center" />
      </p>
      <h1 className="-mt-2 text-fluid-h1 text-fg md:-mt-6">Page not found</h1>
      <Reveal trigger="mount" delay={0.2} distance={16} className="mt-4 max-w-md text-fg-muted">
        <p>The page you are looking for has moved or no longer exists.</p>
      </Reveal>
      <Reveal trigger="mount" delay={0.3} distance={16} className="mt-8">
        <Button href="/" variant="primary" size="lg">
          Back to home
        </Button>
      </Reveal>
    </section>
  )
}
