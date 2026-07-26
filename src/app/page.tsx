'use client'

import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { Navigation } from '@/components/layout/Navigation'
import { Hero } from '@/components/animation/Hero'
import { Fragments } from '@/components/sections/Fragments'
import { Bio } from '@/components/sections/Bio'
import { Release } from '@/components/sections/Release'
import { Verse } from '@/components/sections/Verse'
import { CTASection } from '@/components/ui/CTASection'
import { Footer } from '@/components/layout/Footer'

export default function Home() {
  return (
    <SmoothScroll>
      <header>
        <Navigation />
      </header>
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Fragments />
        <Bio />
        <Release />
        <Verse />
        <CTASection />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
