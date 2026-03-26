'use client'

import * as React from 'react'
import LeverScene from './components/LeverScene'
import SecondViewport from './components/SecondViewport'
import ThirdViewport from './components/ThirdViewport'
import HoverSlider from './components/HoverSlider'

export default function Home() {
  const [shown, setShown] = React.useState<{ red: boolean; blue: boolean; green: boolean }>({
    red: false,
    blue: false,
    green: false,
  })
  const handleLever = (c: 'red' | 'blue' | 'green') => setShown(s => ({ ...s, [c]: true }))

  const [hintOpen, setHintOpen] = React.useState(false)
  const [isTouch, setIsTouch] = React.useState(false)
  React.useEffect(() => {
    setIsTouch(('ontouchstart' in window) || navigator.maxTouchPoints > 0)
    if (!localStorage.getItem('hl-hero-hint')) setHintOpen(true)
  }, [])
  const dismissHint = React.useCallback(() => {
    setHintOpen(false)
    try { localStorage.setItem('hl-hero-hint', '1') } catch {}
  }, [])

  return (
    <main>
      {/* Viewport 1 — standalone hero */}
      <section
        className="full-bleed hero-clip" // ★ add a class we style below
        style={{
          background: '#fff',
          position: 'relative',
          isolation: 'isolate',     // already good: creates a stacking context
          overflow: 'clip',         // ★ clip BOTH axes, not just X
          // Fallback for older Safari (keeps paint inside):
          clipPath: 'inset(0)',     // ★ prevents paint bleeding at certain zooms
          contain: 'paint',         // ★ confine painting to this box
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: '0 auto',
            padding: '6vh 4vw 8vh',
          }}
        >
          <div
            style={{
              display: 'grid',
              gap: '4vw',
              gridTemplateColumns: 'minmax(280px, 0.95fr) minmax(520px, 1.2fr)',
              alignItems: 'start',
              height: '69vh',
            }}
          >
            {/* LEFT column */}
            <div
              style={{
                color: '#000',
                lineHeight: 0.9,
                maxWidth: '42vw',
                marginTop: '16vh',
                marginLeft: '8vw',
                overflow: 'visible',
                position: 'relative',
              }}
            >
              <span style={{ display: 'block', fontSize: 'clamp(30px, 4.2vw, 68px)', fontWeight: 800, letterSpacing: '-0.02em' }}>
                Hidden
              </span>
              <span style={{ display: 'block', fontSize: 'clamp(30px, 4.2vw, 68px)', fontWeight: 800, letterSpacing: '-0.02em', marginTop: '-6px' }}>
                Levers
              </span>

              <div
                className="subhead"
                style={{
                  marginTop: '4vh',
                  fontSize: 'clamp(19px, 1.15vw, 22px)',
                  lineHeight: 1.35,
                  color: '#111', 
                  fontWeight: 400,
                  position: 'relative',
                  overflow: 'visible',
                  textShadow: '0 0.5px 0 rgba(0,0,0,0.15)',

                }}
              >
                <span>We share projects on the activities of a set of firms such as private equity, venture capital, and hedge funds. We seek answers most people miss.  </span>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: '3vh' }}>
                <a href="/blog" style={{ padding: '10px 16px', borderRadius: 12, background: '#111', color: '#fff', fontWeight: 600, textDecoration: 'none' }}>
                  Read the latest
                </a>
                <a href="/about" style={{ padding: '10px 16px', borderRadius: 12, background: 'transparent', color: '#111', fontWeight: 600, textDecoration: 'none', border: '1px solid rgba(0,0,0,0.14)' }}>
                  About the blog
                </a>
              </div>
            </div>

            {/* RIGHT column (model + tags) */}
            <div style={{ position: 'relative', overflow: 'visible' }}>
              <div
                className="modelWrap not-blurred-when-nav-open z-[58]"
                style={{
                  width: '56vw',
                  maxWidth: 960,
                  height: '56vh',
                  minHeight: 320,
                  borderRadius: '16px 0 0 16px',
                  overflow: 'hidden',
                  marginLeft: 'auto',
                  marginTop: '13vh',
                  background: 'transparent',
                  position: 'relative',
                  zIndex: 1,
                  contain: 'paint',   // ★ keep its shadows/after inside too
                }}
                onPointerDown={() => hintOpen && dismissHint()}
                onWheel={() => hintOpen && dismissHint()}
                onTouchStart={() => hintOpen && dismissHint()}
              >
                <div className="glow" />
                <LeverScene
                  hdr="/hdr/Model2.hdr"
                  envMapIntensity={1.2}
                  exposure={1.32}
                  blur={0.08}
                  onLever={handleLever}
                />

                {/* non-blocking hotspots */}
                <div className="hotspots" aria-hidden>
                  <i className="hs blue" style={{ top: '34%', left: '26%' }} />
                  <i className="hs red" style={{ top: '22%', left: '68%' }} />
                  <i className="hs green" style={{ top: '74%', left: '60%' }} />
                </div>

                {hintOpen && (
                  <div className="hint" role="status" aria-live="polite">
                    <div className="hintText">
                      <strong>{isTouch ? 'Tap & drag' : 'Click & drag'} to rotate</strong>
                      <span>{isTouch ? 'Tap levers to play animations' : 'Click levers to play animations'}</span>
                    </div>
                    <button className="hintClose" onClick={dismissHint} aria-label="Dismiss">×</button>
                  </div>
                )}

                <button className="helpBtn" type="button" aria-label="How to interact" onClick={() => setHintOpen(true)}>
                  ?
                </button>
              </div>

              {/* Tags (kept absolute; ensure no negative RHS that widens layout) */}
              <span
                className={`text-black tag red ${shown.red ? 'show' : ''}`}
                style={{ top: '6vh', right: '10vw', left: 'auto', bottom: 'auto', zIndex: 2 }}
              >
                Some levers hide in plain sight.
              </span>

              <span
                className={`text-black tag blue ${shown.blue ? 'show' : ''}`}
                style={{ bottom: '10vh', left: '5vw', right: 'auto', top: 'auto', zIndex: 2 }}
              >
                Some levers are harder to see.
              </span>

              {/* CHANGED: was right: '-1vw' which can push the scroll width */}
              <span
                className={`text-black tag green ${shown.green ? 'show' : ''}`}
                style={{ bottom: '10vh', right: 0, left: 'auto', top: 'auto', zIndex: 2 }}
              >
                Every lever reveals something new. 
              </span>
            </div>
          </div>
        </div>

        <style jsx>{`
          .modelWrap::after {
            content: '';
            position: absolute;
            left: 50%; transform: translateX(-50%);
            bottom: 10px; width: 60%; height: 18px; border-radius: 999px;
            background: radial-gradient(ellipse at center, rgba(0,0,0,0.20), rgba(0,0,0,0) 70%);
            filter: blur(6px); pointer-events: none;
          }
          .glow { position: absolute; inset: 0;
            background: radial-gradient(60% 60% at 55% 50%, rgba(0,0,0,0.06), rgba(0,0,0,0) 70%);
            pointer-events: none; z-index: 0;
          }

          /* ★ keep any painting inside the hero even if zoom/layout shifts */
          .hero-clip { contain: paint; }

          .tag {
            position: absolute;
            padding: 10px 14px; border-radius: 12px;
            background: rgba(255,255,255,0.86); backdrop-filter: blur(6px);
            font-weight: 700; letter-spacing: 0.01em; border: 3px solid transparent;
            box-shadow: 0 6px 20px rgba(0,0,0,0.12); pointer-events: none; opacity: 0;
            transform: translateY(8px); transition: opacity .45s ease, transform .45s ease;
            white-space: nowrap;
            max-inline-size: 90vw;
            overflow: clip;
            text-overflow: ellipsis;
          }
          .tag.show  { opacity: 1; transform: translateY(0); }
          .tag.red   { border-color: #e11d48; }
          .tag.blue  { border-color: #2563eb; }
          .tag.green { border-color: #16a34a; }

          .modelWrap :global(canvas) { cursor: grab; }
          .modelWrap :global(canvas:active) { cursor: grabbing; }

          .hint {
            position: absolute; left: 12px; bottom: 12px; display: inline-flex; gap: 10px; align-items: start;
            background: rgba(0,0,0,.6); color: #fff; padding: 10px 12px; border-radius: 12px; backdrop-filter: blur(2px);
            z-index: 4; pointer-events: auto; user-select: none; animation: fadeIn .25s ease;
          }
          .hintText { display: grid; line-height: 1.2; font-size: 12px; }
          .hintText strong { font-size: 13px; }
          .hintClose { background: transparent; border: 0; color: #fff; font-size: 18px; line-height: 1; cursor: pointer; margin-top: -4px; }
          .helpBtn { position: absolute; right: 10px; bottom: 10px; width: 28px; height: 28px; border-radius: 50%;
            background: rgba(0,0,0,.55); color: #fff; border: 0; cursor: pointer; z-index: 4; display: grid; place-items: center; font-weight: 700; backdrop-filter: blur(2px);
          }

          .hotspots { position: absolute; inset: 0; pointer-events: none; z-index: 3; }
          .hs { --c: #999; position: absolute; width: 18px; height: 18px; transform: translate(-50%, -50%); }
          .hs::before, .hs::after { content: ''; position: absolute; inset: 0; border-radius: 50%; }
          .hs::before { border: 2px solid var(--c); animation: pulse 1.6s ease-in-out infinite; opacity: .9; }
          .hs::after { width: 6px; height: 6px; margin: auto; background: var(--c); top: 0; bottom: 0; left: 0; right: 0; }
          .hs.red   { --c: #e11d48; }
          .hs.blue  { --c: #2563eb; }
          .hs.green { --c: #16a34a; }

          @keyframes pulse { 0% { transform: scale(1); opacity: .9; } 50% { transform: scale(1.25); opacity: .6; } 100% { transform: scale(1); opacity: .9; } }
          @keyframes fadeIn { from { opacity: 0; transform: translateY(4px) } to { opacity: 1; transform: none } }

          @media (prefers-reduced-motion: reduce) {
            .hint { animation: none; }
            .hs::before { animation: none; }
          }
        `}</style>
      </section>

      {/* Viewport 2 & 3 — ensure they start cleanly above their own stacking contexts */}
      <section style={{ position: 'relative', zIndex: 0 }}>
        <SecondViewport imageSrc="/Office.png" imageAlt="Hidden Levers — secondary visual" />
      </section>
      <section style={{ position: 'relative', zIndex: 0 }}>
        <ThirdViewport />
      </section>
    </main>
  )
}
