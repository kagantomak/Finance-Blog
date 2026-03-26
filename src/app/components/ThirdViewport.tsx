'use client'

import * as React from 'react'

export default function ThirdViewport({
  leftTitle = 'Mathematical analysis:',
  leftBody = 'It is essential that we back up our key arguments with quantitative data. We rely on mathematical methods to draw insights from the data we collect. We will mostly use math for modelling. We’ll also be using it for optimization, forecasting, and simulation to show how deals pay out.',
  rightTitle = 'Economic commentary:',
  rightBody = `Companies live inside economies. They shape them and are shaped by them. We’ll examine how private capital activity spills into the real economy, and how macro shifts feed back into firm decisions. We’ll fill the gaps in our market understanding and keep it light.`,
  leftColor = '#8B1E2E',   // bc1a30ff
  rightColor = '#1E5A3F',  // 077348ff
  textColor = '#ffffff',
  minVH = 52,              // minimum viewport height this section occupies
}: {
  leftTitle?: string
  leftBody?: string
  rightTitle?: string
  rightBody?: string
  leftColor?: string
  rightColor?: string
  textColor?: string
  minVH?: number
}) {
  return (
    <section
      aria-labelledby="third-viewport-heading"
      style={{
        width: '100dvw',                   // full-bleed
        marginLeft: 'calc(50% - 50dvw)',   // cancel parent centering
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: `${minVH}vh`,
        }}
      >
        {/* Left half */}
        <article
          style={{
            background: leftColor,
            color: textColor,
            padding: '8vh 4dvw',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div style={{ maxWidth: 680 }}>
            <h3
              id="third-viewport-heading"
              style={{
                fontSize: 'clamp(22px, 2.4dvw, 34px)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
                marginBottom: '2vh',
              }}
            >
              {leftTitle}
            </h3>
            <p
              style={{
                fontSize: 'clamp(16px, 1.1dvw, 20px)',
                lineHeight: 1.55,
                color: 'rgba(255,255,255,0.9)',
                maxWidth: '60ch',
              }}
            >
              {leftBody}
            </p>
          </div>
        </article>

        {/* Right half */}
        <article
          style={{
            background: rightColor,
            color: textColor,
            padding: '8vh 4dvw',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div style={{ maxWidth: 680 }}>
            <h3
              style={{
                fontSize: 'clamp(22px, 2.4dvw, 34px)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
                marginBottom: '2vh',
              }}
            >
              {rightTitle}
            </h3>
            <p
              style={{
                fontSize: 'clamp(16px, 1.1dvw, 20px)',
                lineHeight: 1.55,
                color: 'rgba(255,255,255,0.9)',
                maxWidth: '60ch',
              }}
            >
              {rightBody}
            </p>
          </div>
        </article>
      </div>

      {/* Mobile: stack the halves */}
      <style jsx>{`
        @media (max-width: 900px) {
          section > div {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          section article {
            padding: 6vh 5dvw !important;
          }
        }
      `}</style>
    </section>
  )
}
