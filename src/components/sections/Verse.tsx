'use client'

import { useEffect, useRef } from 'react'
import { revealOnEnter } from '@/lib/reveal'
import { SpotlightBorder } from '@/components/effects/SpotlightBorder'
import { CurtainReveal } from '@/components/effects/CurtainReveal'

const verses = [
  'Voice is the first instrument.',
  'The synthesizer dreams what the voice cannot say.',
  'A song is a room you build for one feeling.',
  'Good morning — the bravest word in any language.',
  'Fortune is not luck. It is attention.',
  'The elephant remembers what the heart forgets.',
  'Intimacy is the only architecture that matters.',
]

export function Verse() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return
    const disposers: Array<() => void> = []
    ;(async () => {
      disposers.push(await revealOnEnter(root.querySelectorAll('.verse-line'), { y: 25, duration: 0.7, stagger: 0.04 }))
    })()
    return () => disposers.forEach((d) => d())
  }, [])

  return (
    <CurtainReveal ref={sectionRef} id="verse" className="gallery-section relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-signal-hairline" />

      <div className="max-w-5xl mx-auto px-6 md:px-10 relative z-10">
        <h2 className="section-label mb-24">Verse /</h2>

        <div className="space-y-8 md:space-y-12">
          {verses.map((line, i) => (
            <SpotlightBorder key={i} className="verse-line opacity-0">
              <p
                className={`font-display text-[clamp(1.5rem,6vw,4rem)] md:text-4xl lg:text-5xl leading-[1.25] tracking-[-0.01em] py-8 px-6 md:px-10 ${
                  i === verses.length - 1
                    ? 'font-medium italic text-signal-warm'
                    : i === 0
                      ? 'font-medium text-signal'
                      : 'text-ink-secondary'
                }`}
              >
                {line}
              </p>
            </SpotlightBorder>
          ))}
        </div>

        <div className="mt-20 rose-thread w-20" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-signal-hairline" />
    </CurtainReveal>
  )
}
