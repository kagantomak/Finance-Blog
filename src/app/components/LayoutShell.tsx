'use client'

import { usePathname } from 'next/navigation'
import TopBar from './TopBar'
import SlideNav from './SlideNav'

export default function LayoutShell() {
  const pathname = usePathname()
  if (pathname?.startsWith('/studio')) return null
  return (
    <>
      <TopBar />
      <SlideNav />
    </>
  )
}