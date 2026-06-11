import Link from 'next/link'

export default function FirstViewport() {
  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(to top, #7a0f0f 0%, #3d0505 40%, #000 100%)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 8vw',
    }}>
      <div style={{ maxWidth: '55vw' }}>
        <h1 style={{
          fontFamily: 'var(--font-bebas), sans-serif',
          fontSize: 'clamp(36px, 5.5vw, 88px)',
          fontWeight: 400,
          color: '#fff',
          lineHeight: 1.05,
          letterSpacing: '0.02em',
          margin: '0 0 24px 0',
        }}>
          We experiment on<br />
ideas in real markets,<br />
so you don't have to.
        </h1>

        <p style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: 'clamp(15px, 1.2vw, 20px)',
          color: 'rgba(255,255,255,0.7)',
          lineHeight: 1.6,
          margin: '0 0 40px 0',
          maxWidth: '480px',
        }}>
          Every idea gets a real shot — no shortcuts, no simulations.
        </p>

        <Link href="/blog" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '12px 24px',
          background: '#fff',
          color: '#000',
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontWeight: 600,
          fontSize: '14px',
          borderRadius: '6px',
          textDecoration: 'none',
        }}>
          ▶ Read the latest
        </Link>
      </div>
    </section>
  )
}