'use client'

import * as React from 'react'
import gsap from 'gsap'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

export default function SmoothWrapper({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    let smoother: ReturnType<typeof ScrollSmoother.create> | null = null

    const delay = setTimeout(() => {
      smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 2,
        smoothTouch: 0.1,
        effects: false,
        normalizeScroll: true,
      })
    }, 100)

    return () => {
      clearTimeout(delay)
      smoother?.kill()
    }
  }, [])

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  )
}