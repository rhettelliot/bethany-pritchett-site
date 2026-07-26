'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

/**
 * Kinetic track names marquee.
 *
 * Renders the album track list as an infinite horizontal band that scrolls
 * slowly in one direction. On hover it slows and each title lights up. Uses two
 * duplicated rows to create a seamless loop.
 */
export function TrackMarquee({ tracks }: { tracks: readonly { title: string }[] }) {
  const reduced = useReducedMotion()
  const rowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced || !rowRef.current) return
    const row = rowRef.current
    let pos = 0
    let raf: number | null = null
    const speed = 0.35
    let hover = false

    const step = () => {
      pos -= hover ? 0.12 : speed
      const width = row.scrollWidth / 2
      if (pos <= -width) pos += width
      row.style.transform = `translate3d(${pos}px, 0, 0)`
      raf = requestAnimationFrame(step)
    }

    const onEnter = () => { hover = true }
    const onLeave = () => { hover = false }

    row.addEventListener('mouseenter', onEnter)
    row.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(step)

    return () => {
      row.removeEventListener('mouseenter', onEnter)
      row.removeEventListener('mouseleave', onLeave)
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [reduced])

  const items = tracks.map((t) => t.title)
  const loop = [...items, ...items, ...items, ...items]

  return (
    <div className="w-full overflow-hidden py-6 border-y border-signal-hairline select-none" role="list" aria-label="Track titles">
      <div
        ref={rowRef}
        className="flex whitespace-nowrap will-change-transform"
        style={{ transform: reduced ? 'translate3d(0,0,0)' : undefined }}
      >
        {loop.map((title, i) => (
          <span
            key={`${title}-${i}`}
            className="inline-flex items-center gap-6 px-6 group"
            role="listitem"
          >
            <span className="font-display text-lg md:text-3xl italic text-ink-ghost transition-colors duration-500 group-hover:text-signal-warm">
              {title}
            </span>
            <span className="text-signal/20 text-lg" aria-hidden="true">♦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
