'use client'

import * as React from 'react'
import LeverScene from './LeverScene'

export default function SecondViewport() {
  const [shown, setShown] = React.useState<{ red: boolean; blue: boolean; green: boolean }>({
    red: false,
    blue: false,
    green: false,
  })
  const handleLever = (c: 'red' | 'blue' | 'green') => setShown(s => ({ ...s, [c]: true }))

  return (
    <section
      style={{
        background: '#1a161f',
        position: 'relative',
        isolation: 'isolate',
        overflow: 'clip',
        clipPath: 'inset(0)',
        contain: 'paint',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        className="modelWrap"
        style={{
          width: '56vw',
          maxWidth: 960,
          height: '65vh',
          minHeight: 320,
          borderRadius: 16,
          overflow: 'hidden',
          background: 'transparent',
          position: 'relative',
        }}
      >
        <div className="glow" />
        <LeverScene
          hdr="/hdr/Model2.hdr"
          envMapIntensity={1.2}
          exposure={1.32}
          blur={0.08}
          onLever={handleLever}
        />
      </div>

      <span className={`tag red ${shown.red ? 'show' : ''}`}>
        Some levers hide in plain sight.
      </span>
      <span className={`tag blue ${shown.blue ? 'show' : ''}`}>
        Some levers are harder to see.
      </span>
      <span className={`tag green ${shown.green ? 'show' : ''}`}>
        Every lever reveals something new.
      </span>

      <style jsx>{`
        .glow {
          position: absolute; inset: 0;
          background: radial-gradient(60% 60% at 55% 50%, rgba(0,0,0,0.06), rgba(0,0,0,0) 70%);
          pointer-events: none; z-index: 0;
        }

        .tag {
          position: absolute;
          padding: 10px 14px; border-radius: 12px;
          background: rgba(255,255,255,0.86); backdrop-filter: blur(6px);
          font-weight: 700; letter-spacing: 0.01em; border: 3px solid transparent;
          box-shadow: 0 6px 20px rgba(0,0,0,0.12); pointer-events: none; opacity: 0;
          transform: translateY(8px); transition: opacity .45s ease, transform .45s ease;
          white-space: nowrap; color: #000;
        }
        .tag.show { opacity: 1; transform: translateY(0); }
        .tag.red   { border-color: #e11d48; top: 12%; left: 8%; }
        .tag.blue  { border-color: #2563eb; bottom: 12%; left: 8%; }
        .tag.green { border-color: #16a34a; bottom: 12%; right: 8%; }

        .modelWrap :global(canvas) { cursor: grab; }
        .modelWrap :global(canvas:active) { cursor: grabbing; }

        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px) } to { opacity: 1; transform: none } }

        @media (prefers-reduced-motion: reduce) {}
      `}</style>
    </section>
  )
}