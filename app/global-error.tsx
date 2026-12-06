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
        style={{ margin: 0, background: '#151720', color: '#F5F5FA', fontFamily: 'Poppins, system-ui, sans-serif' }}
      >
        <section style={{ maxWidth: 720, margin: '0 auto', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem 1.5rem' }}>
          <div style={{ background: '#1C202B', border: '1px solid #2A3041', borderRadius: 24, padding: '2.5rem', boxShadow: '0 18px 36px -24px rgba(0,0,0,0.7)' }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#A18BFF' }}>
              Global error
            </p>
            <h1 style={{ margin: '1rem 0 0', fontSize: 'clamp(1.8rem, 5vw, 2.6rem)', fontWeight: 600, lineHeight: 1.15 }}>
              Something went wrong.
            </h1>
            <p style={{ margin: '1rem 0 0', color: '#A6ADBD', lineHeight: 1.7 }}>
              An unrecoverable issue occurred while loading this page. Please retry.
            </p>
            {error?.message ? <p style={{ margin: '1rem 0 0', fontSize: 14, color: '#A6ADBD' }}>Details: {error.message}</p> : null}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: '2rem' }}>
              <button
                type="button"
                onClick={reset}
                style={{ border: 0, cursor: 'pointer', borderRadius: 12, background: '#7658E8', color: '#fff', padding: '0.85rem 2rem', fontSize: 15, fontWeight: 500, fontFamily: 'inherit' }}
              >
                Retry
              </button>
              <a
                href="/"
                style={{ borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)', background: '#1C202B', color: '#F5F5FA', padding: '0.85rem 2rem', fontSize: 15, fontWeight: 500, textDecoration: 'none' }}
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
