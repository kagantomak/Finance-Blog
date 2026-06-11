'use client'

import FirstViewport from './components/FirstViewport'
import SecondViewport from './components/SecondViewport'
import ThirdViewport from './components/ThirdViewport'

export default function Home() {
  return (
    <main>
      <FirstViewport />
      <section style={{ position: 'relative', zIndex: 0 }}>
        <SecondViewport />
      </section>
      <section style={{ position: 'relative', zIndex: 0 }}>
        <ThirdViewport />
      </section>
    </main>
  )
}