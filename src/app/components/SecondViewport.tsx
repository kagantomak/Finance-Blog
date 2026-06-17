'use client'

import * as React from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LeverScene from './LeverScene'

gsap.registerPlugin(ScrollTrigger)

const FULL_ROTATION = 2 * Math.PI
const SCROLL_DISTANCE = 3500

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
          onRotation={() => setReady(true)}
          controlledAngle={angle}
          triggerLever={triggerLever}
        />
      </div>

      <span className={`tag blue ${shown.blue ? 'show' : ''}`}>
        Entrepreneurial<br/>Experiments
      </span>
      <span className={`tag green ${shown.green ? 'show' : ''}`}>
        Quantitative<br/>Models
      </span>
      <span className={`tag red ${shown.red ? 'show' : ''}`}>
        Fintech Tools
      </span>

      <style jsx>{`
        .glow {
          position: absolute; inset: 0;
          background: radial-gradient(60% 60% at 55% 50%, rgba(0,0,0,0.06), rgba(0,0,0,0) 70%);
          pointer-events: none; z-index: 0;
        }

        .tag {
          position: absolute;
          font-family: var(--font-bebas);
          font-size: clamp(1.2rem, 2.2vw, 2rem);
          letter-spacing: 0.05em;
          pointer-events: none; opacity: 0;
          transition: opacity .45s ease;
          color: #000;
          z-index: 1;
          line-height: 1.1;
        }
        .tag.show { opacity: 1; }

        .tag.blue {
  top: 0; left: 0;
  width: 28%; height: 75%;
  clip-path: polygon(0 0, 100% 0, 0 100%);
  background: linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(219,234,254,0.92) 100%);
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 8% 12% 0 3%;
}

        .tag.green {
          top: 0; right: 0;
          width: 28%; height: 75%;
          clip-path: polygon(0 0, 100% 0, 100% 100%);
          background: linear-gradient(225deg, rgba(255,255,255,0.92) 0%, rgba(220,252,231,0.92) 100%);
          display: flex;
          align-items: flex-start;
          justify-content: flex-end;
          padding: 8% 6% 0 8%;
          text-align: right;
        }

        .tag.red {
          bottom: 0; left: 50%;
          transform: translateX(-50%);
          width: 60%; height: 18%;
          clip-path: polygon(15% 0, 85% 0, 100% 100%, 0% 100%);
          background: linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(254,226,226,0.92) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .tag.red.show { opacity: 1; }

        .modelWrap :global(canvas) { cursor: default; }
      `}</style>
    </div>
  )
}