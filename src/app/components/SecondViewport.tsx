'use client'

import * as React from 'react'
import { useInView } from 'react-intersection-observer'
import dynamic from 'next/dynamic'

// ✅ Correct dynamic import for a *default export* component
// (this works perfectly if LeverBoxes.tsx ends with `export default function LeverBoxes() { ... }`)
const LeverBoxes = dynamic(() => import('../components/LeverBoxes'), {
  ssr: false,
})

type Tab = { title: string; content: React.ReactNode }

const DEFAULT_TABS: Tab[] = [
  {
    title: 'Explain the mechanics of private capital',
    content:
      'We get to the heart of private capital by taking questions people take for granted and examining them more closely. We explore incentives and constraints across stakeholders to show why the system works the way it does.',
  },
  {
    title: 'Tell stories of the private capital world',
    content:
      'We trace the history of private capital and name the contributions of key players along the way. We connect the dots between important episodes so the system makes sense.',
  },
  {
    title: 'Reveal the forces behind private capital decisions',
    content:
      'We analyze real decisions made by many firms to understand their rationale and evaluate outcomes. We formulate decisions of our own to make comparisons.',
  },
]

const IMAGE_H = '54vh'

export default function SecondViewport({
  tabs = DEFAULT_TABS,
}: {
  tabs?: Tab[]
}) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section
      style={{
        background: '#000000ff',
        color: '#fff',
        width: '100dvw',
        marginLeft: 'calc(50% - 50dvw)',
        padding: '10vh 4dvw',
      }}
    >
      <div
        className="sv-grid"
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          display: 'grid',
          gap: '2.5dvw',
          gridTemplateColumns: 'minmax(360px, 0.95fr) minmax(520px, 1.05fr)',
          gridTemplateRows: 'auto 1fr',
          gridTemplateAreas: `
            "title ."
            "tabs  image"
          `,
          alignItems: 'start',
        }}
      >
        {/* Row 1, left only: section title */}
        <h2
          style={{
            gridArea: 'title',
            fontSize: 'clamp(22px, 2.6dvw, 36px)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            margin: 0,
            marginBottom: '1.2vh',
          }}
        >
          Our Goal:
        </h2>

        {/* Row 2, left: cards */}
        <div
          style={{
            gridArea: 'tabs',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.8vh',
          }}
        >
          {tabs.map((t, i) => (
            <div
              key={t.title + i}
              style={{
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.06)',
                boxShadow: '0 0 0 1px rgba(0,0,0,0.06) inset',
                overflow: 'hidden',
              }}
            >
              <div style={{ padding: '16px 18px 0 18px' }}>
                <span
                  style={{
                    fontSize: 'clamp(15px, 1.2dvw, 18px)',
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                  title={t.title}
                >
                  {t.title}
                </span>
              </div>

              <div
                style={{
                  padding: '10px 18px 16px 18px',
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: 'clamp(14px, 1.05dvw, 16px)',
                  lineHeight: 1.5,
                }}
              >
                {t.content}
              </div>
            </div>
          ))}
        </div>

        {/* Row 2, right: 3D viewport */}
        <div
          ref={ref}
          style={{
            gridArea: 'image',
            position: 'relative',
            width: '100%',
            height: '60vh',
            minHeight: 440,
            borderRadius: 16,
            marginTop: '-0.4vh',
            marginLeft: '2dvw',
            overflow: 'hidden',
            background: 'transparent',
            border: '1px solid rgba(0, 0, 0, 1)',
          }}
        >
          {/* Lazy-load LeverBoxes only when visible */}
          {inView && <LeverBoxes />}
        </div>
      </div>

      {/* Mobile layout */}
      <style jsx>{`
        @media (max-width: 900px) {
          .sv-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto auto;
            grid-template-areas:
              "title"
              "tabs"
              "image";
            gap: 2.4vh;
          }
        }
      `}</style>
    </section>
  )
}
