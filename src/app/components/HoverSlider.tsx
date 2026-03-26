'use client'

import * as React from 'react'

type Props = {
  children: React.ReactNode
  width?: number
  height?: number
  bottom?: number
  right?: number
  bg?: string
  accent?: string
  zIndex?: number
}

export default function HoverSlider({
  children,
  width = 360,
  height = 150,
  bottom = 28,
  right = 28,
  bg = '#0f0f13',
  accent = '#2a3f8f',
  zIndex = 10,
}: Props) {
  const [open, setOpen] = React.useState(false)

  return (
    <div style={{ position: 'absolute', bottom, right, zIndex, pointerEvents: 'auto' }}>
      <div
        onPointerEnter={() => setOpen(true)}
        onPointerLeave={() => setOpen(false)}
        style={{
          position: 'relative',
          width: open ? width : 16,
          height,
          transition: 'width 260ms cubic-bezier(.22,.61,.36,1)',
          borderRadius: 14,
          overflow: 'hidden',
          boxShadow: '0 8px 28px rgba(0,0,0,.22)',
          background: bg,
        }}
        aria-expanded={open}
        role="complementary"
      >
        <button
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close panel' : 'Open panel'}
          style={{
            position: 'absolute',
            inset: 0,
            width: 20,
            background: accent,
            border: 'none',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: 6,
              top: '50%',
              width: 8,
              height: 28,
              transform: 'translateY(-50%)',
              borderRadius: 4,
              background:
                'repeating-linear-gradient(90deg, rgba(255,255,255,.7) 0 2px, transparent 2px 4px)',
              opacity: 0.8,
            }}
          />
        </button>

        <div
          style={{
            position: 'absolute',
            left: 24,
            right: 14,
            top: 14,
            bottom: 14,
            opacity: open ? 1 : 0,
            transform: `translateX(${open ? 0 : 8}px)`,
            transition: 'opacity 220ms ease, transform 220ms ease',
            color: 'white',
            fontSize: 14,
            lineHeight: 1.4,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
