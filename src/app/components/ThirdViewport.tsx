'use client'

import dynamic from 'next/dynamic'

const LeverBoxes = dynamic(() => import('./LeverBoxes'), { ssr: false })

const BOX = { width: '20vw', height: '20vw' }

export default function ThirdViewport() {
  return (
    <section style={{
      background: '#000',
      position: 'relative',
      height: '100vh',
      overflow: 'hidden',
    }}>
      {/* Left top — red */}
      <div style={{
        position: 'absolute',
        top: '8vh',
        left: '4vw',
        ...BOX,
        transform: 'rotate(-10deg)',
      }}>
        <LeverBoxes src="/LeverBox_red.glb" />
      </div>

      {/* Left bottom — green */}
      <div style={{
        position: 'absolute',
        bottom: '5vh',
        left: '8vw',
        ...BOX,
        transform: 'rotate(6deg)',
      }}>
        <LeverBoxes src="/LeverBox_green.glb" />
      </div>

      {/* Right top — green */}
      <div style={{
        position: 'absolute',
        top: '8vh',
        right: '4vw',
        ...BOX,
        transform: 'rotate(10deg)',
      }}>
        <LeverBoxes src="/LeverBox_green.glb" />
      </div>

      {/* Right bottom — red */}
      <div style={{
        position: 'absolute',
        bottom: '5vh',
        right: '8vw',
        ...BOX,
        transform: 'rotate(-6deg)',
      }}>
        <LeverBoxes src="/LeverBox_red.glb" />
      </div>

      {/* Center text */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        zIndex: 10,
        pointerEvents: 'none',
        width: '55vw',
      }}>
        <span style={{
          fontFamily: 'var(--font-bebas), sans-serif',
          fontSize: 'clamp(28px, 3.2vw, 52px)',
          fontWeight: 400,
          color: '#fff',
          lineHeight: 1.15,
          display: 'block',
          letterSpacing: '0.05em',
        }}>
          Journaling every step from A to Z, <br />
          pulling all the levers in between.
        </span>
      </div>
    </section>
  )
}