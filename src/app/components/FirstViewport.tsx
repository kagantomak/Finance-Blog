'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

const STATS = {
  run: 0,
  active: 1,
  margin: 0,
}

function countUp(el: HTMLElement, target: number, duration: number) {
  const start = performance.now()
  const update = (now: number) => {
    const progress = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    const value = Math.round(eased * target)
    el.textContent = `${value}`
    if (progress < 1) requestAnimationFrame(update)
  }
  requestAnimationFrame(update)
}

function countUpMargin(el: HTMLElement, target: number, duration: number) {
  const start = performance.now()
  const update = (now: number) => {
    const progress = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    const value = (eased * target).toFixed(1)
    el.textContent = `+${value}%`
    if (progress < 1) requestAnimationFrame(update)
  }
  requestAnimationFrame(update)
}

export default function FirstViewport() {
  const runRef = useRef<HTMLSpanElement>(null)
  const activeRef = useRef<HTMLSpanElement>(null)
  const marginRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const delay = setTimeout(() => {
      if (runRef.current) countUp(runRef.current, STATS.run, 1500)
      if (activeRef.current) countUp(activeRef.current, STATS.active, 1500)
      if (marginRef.current) countUpMargin(marginRef.current, STATS.margin, 1800)
    }, 400)
    return () => clearTimeout(delay)
  }, [])

  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(to top, #7a0f0f 0%, #3d0505 40%, #000 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 8vw',
      gap: '4vw',
    }}>
      {/* Left: hero text */}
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

      {/* Right: live stat card */}
      <div style={{
        flexShrink: 0,
        width: 'clamp(300px, 30vw, 480px)',
        background: 'rgba(255,255,255,0.06)',
        border: '0.5px solid rgba(255,255,255,0.12)',
        borderRadius: '16px',
        padding: '1.75rem',
      }}>
        <p style={{
          fontSize: '11px',
          letterSpacing: '0.08em',
          color: 'rgba(255,255,255,0.4)',
          margin: '0 0 1.25rem',
          textTransform: 'uppercase',
          fontFamily: 'var(--font-geist-sans)',
        }}>
          Live Experiment Data
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '0.5px solid rgba(255,255,255,0.08)', paddingBottom: '1rem' }}>
            <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-geist-sans)' }}>Experiments Run</span>
            <span ref={runRef} style={{ fontSize: '28px', fontWeight: 500, fontFamily: 'var(--font-geist-mono)', color: '#fff' }}>0</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '0.5px solid rgba(255,255,255,0.08)', paddingBottom: '1rem' }}>
            <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-geist-sans)' }}>Experiments Active</span>
            <span ref={activeRef} style={{ fontSize: '28px', fontWeight: 500, fontFamily: 'var(--font-geist-mono)', color: '#fff' }}>0</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-geist-sans)' }}>Best Margin</span>
            <span ref={marginRef} style={{ fontSize: '28px', fontWeight: 500, fontFamily: 'var(--font-geist-mono)', color: '#4ade80' }}>+0.0%</span>
          </div>
        </div>
      </div>
    </section>
  )
}