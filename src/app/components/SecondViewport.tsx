'use client'

import * as React from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LeverScene from './LeverScene'

gsap.registerPlugin(ScrollTrigger)

const FULL_ROTATION = 2 * Math.PI
const SCROLL_DISTANCE = 3500 // increased from 1500 — slows rotation relative to scroll

const LEVER_THRESHOLDS: Array<{ color: 'red' | 'blue' | 'green'; progress: number }> = [
  { color: 'red', progress: 0 },
  { color: 'blue', progress: 1.3 / FULL_ROTATION },
  { color: 'green', progress: 2.335 / FULL_ROTATION },
]

export default function SecondViewport() {
  const sectionRef = React.useRef<HTMLDivElement>(null)
  const [ready, setReady] = React.useState(false)

  const [shown, setShown] = React.useState<{ red: boolean; blue: boolean; green: boolean }>({
    red: false,
    blue: false,
    green: false,
  })
  const [angle, setAngle] = React.useState(0)
  const [triggerLever, setTriggerLever] = React.useState<'red' | 'blue' | 'green' | null>(null)

  const firedRef = React.useRef<Set<'red' | 'blue' | 'green'>>(new Set())
  const handleLever = (c: 'red' | 'blue' | 'green') => setShown(s => ({ ...s, [c]: true }))

  // Only register the ScrollTrigger/pin once the scene has rendered at least one frame.
  React.useEffect(() => {
    if (!ready) return
    const section = sectionRef.current
    if (!section) return

    const obj = { progress: 0 }

    const tween = gsap.to(obj, {
      progress: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: `+=${SCROLL_DISTANCE}`,
        pin: true,
        anticipatePin: 1,
        scrub: true,
      },
      onUpdate: () => {
        const newAngle = obj.progress * FULL_ROTATION
        setAngle(newAngle)

        for (const { color, progress: thresh } of LEVER_THRESHOLDS) {
          if (!firedRef.current.has(color) && obj.progress >= thresh) {
            firedRef.current.add(color)
            setTriggerLever(color)
            handleLever(color)
          }
        }
      },
    })

    // give layout a moment to settle, then recalc trigger positions
    ScrollTrigger.refresh()

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [ready])

  return (
    <div
      ref={sectionRef}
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
          onRotation={() => setReady(true)} // fires every frame once the scene is rendering
          controlledAngle={angle}
          triggerLever={triggerLever}
        />
      </div>

      <span className={`tag red ${shown.red ? 'show' : ''}`}>
        
      </span>
      <span className={`tag blue ${shown.blue ? 'show' : ''}`}>
        
      </span>
      <span className={`tag green ${shown.green ? 'show' : ''}`}>
        
      </span>

      <style jsx>{`
        .glow {
          position: absolute; inset: 0;
          background: radial-gradient(60% 60% at 55% 50%, rgba(0,0,0,0.06), rgba(0,0,0,0) 70%);
          pointer-events: none; z-index: 0;
        }

.tag {
          position: absolute;
          padding: 24px 32px;
          background: rgba(255,255,255,0.86);
          backdrop-filter: blur(6px);
          font-weight: 700; letter-spacing: 0.01em;
          box-shadow: 0 6px 20px rgba(0,0,0,0.12);
          pointer-events: none; opacity: 0;
          transform: translateY(8px);
          transition: opacity .45s ease, transform .45s ease;
          color: #000;
          display: flex;
          align-items: flex-start;
          justify-content: flex-start;
          z-index: 1;
        }
        .tag.show { opacity: 1; transform: translateY(0); }

        .tag.blue {
  top: 0; left: 0;
  width: 28%; height: 75%;
  clip-path: polygon(0 0, 100% 0, 0 100%);
  padding-top: 10%;
  background: linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(219,234,254,0.92) 100%);
}

.tag.green {
  top: 0; right: 0;
  width: 28%; height: 75%;
  clip-path: polygon(0 0, 100% 0, 100% 100%);
  justify-content: flex-end;
  padding-top: 10%;
  background: linear-gradient(225deg, rgba(255,255,255,0.92) 0%, rgba(220,252,231,0.92) 100%);
}

.tag.red {
  bottom: 0; left: 50%;
  transform: translateX(-50%) translateY(8px);
  width: 60%; height: 18%;
  clip-path: polygon(15% 0, 85% 0, 100% 100%, 0% 100%);
  align-items: center;
  justify-content: center;
  text-align: center;
  background: linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(254,226,226,0.92) 100%);
}
        .tag.red.show { transform: translateX(-50%) translateY(0); }

        .modelWrap :global(canvas) { cursor: grab; }
        .modelWrap :global(canvas:active) { cursor: grabbing; }
      `}</style>
    </div>
  )
}
