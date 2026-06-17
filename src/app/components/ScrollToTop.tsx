'use client'
import { useEffect } from 'react'

export default function ScrollToTop() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    // Small delay to let ScrollSmoother initialize first
    const t = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' })
      // Also reset the smooth-content transform directly
      const content = document.getElementById('smooth-content')
      if (content) content.style.transform = 'translateY(0px)'
    }, 50)
    return () => clearTimeout(t)
  }, [])
  return null
}