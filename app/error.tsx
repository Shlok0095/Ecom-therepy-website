'use client'

import { useEffect } from 'react'

import { Button } from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Container from '@/components/ui/Container'
import SectionLabel from '@/components/ui/SectionLabel'

type ErrorPageProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="relative flex min-h-[100svh] items-center bg-graphite py-32">
      <Container className="max-w-3xl">
        <Card className="p-8 md:p-12">
          <SectionLabel>Something went wrong</SectionLabel>
          <h1 className="mt-4 text-fluid-h1 text-fg">We hit an unexpected error.</h1>
          <p className="mt-4 max-w-xl text-fluid-lead text-fg-muted">
            Please retry the page. If it keeps happening, contact us and we will help straight away.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" onClick={reset}>
              Try again
            </Button>
            <Button variant="secondary" size="lg" href="/contact">
              Contact us
            </Button>
          </div>
        </Card>
      </Container>
    </section>
  )
}
