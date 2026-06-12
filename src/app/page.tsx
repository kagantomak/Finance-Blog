'use client'

import FirstViewport from './components/FirstViewport'
import SecondViewport from './components/SecondViewport'
import ThirdViewport from './components/ThirdViewport'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import SmoothWrapper from './components/SmoothWrapper'

export default function Home() {
  return (
    <SmoothWrapper>
      <ScrollToTop />
      <main>
        <FirstViewport />
        <section style={{ position: 'relative', zIndex: 0 }}>
          <SecondViewport />
        </section>
        <section style={{ position: 'relative', zIndex: 0 }}>
          <ThirdViewport />
        </section>
        <Footer />
      </main>
    </SmoothWrapper>
  )
}