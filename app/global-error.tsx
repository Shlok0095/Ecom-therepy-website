'use client'

type GlobalErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

/**
 * Last-resort boundary: replaces the root layout (so no fonts or providers are available), which is why it
 * is deliberately self-contained — plain elements, system font stack, inline values from the design tokens.
 */
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body
        style={{ margin: 0, background: '#FFFFFF', color: '#000000', fontFamily: 'var(--font-geist-sans), system-ui, sans-serif' }}
      >
        <section style={{ maxWidth: 720, margin: '0 auto', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem 1.5rem' }}>
          <div style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 24, padding: '2.5rem', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#666666' }}>
              Global error
            </p>
            <h1 style={{ margin: '1rem 0 0', fontSize: 'clamp(1.8rem, 5vw, 2.6rem)', fontWeight: 600, lineHeight: 1.15 }}>
              Something went wrong.
            </h1>
            <p style={{ margin: '1rem 0 0', color: '#666666', lineHeight: 1.7 }}>
              An unrecoverable issue occurred while loading this page. Please retry.
            </p>
            {error?.message ? <p style={{ margin: '1rem 0 0', fontSize: 14, color: '#666666' }}>Details: {error.message}</p> : null}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: '2rem' }}>
              <button
                type="button"
                onClick={reset}
                style={{ border: 0, cursor: 'pointer', borderRadius: 12, background: '#000000', color: '#FFFFFF', padding: '0.85rem 2rem', fontSize: 15, fontWeight: 500, fontFamily: 'inherit' }}
              >
                Retry
              </button>
              <a
                href="/"
                style={{ borderRadius: 12, border: '1px solid #DCDCDC', background: '#FFFFFF', color: '#000000', padding: '0.85rem 2rem', fontSize: 15, fontWeight: 500, textDecoration: 'none' }}
              >
                Go home
              </a>
            </div>
          </div>
        </section>
      </body>
    </html>
  )
}
