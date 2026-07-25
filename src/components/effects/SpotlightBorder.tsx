'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

/**
 * SpotlightBorder
 *
 * Wraps children in a card with an animated border where a light spot travels
 * along the perimeter. The border is composed of a conic gradient rotating
 * behind the card content, with a soft rose/cream palette.
 */
export function SpotlightBorder({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const reduced = useReducedMotion()
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced || !wrapperRef.current) return
    const wrapper = wrapperRef.current
    let raf: number | null = null
    let angle = 0

    const tick = () => {
      angle = (angle + 0.4) % 360
      wrapper.style.setProperty('--spotlight-angle', `${angle}deg`)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <div
        className="absolute -inset-[1px] rounded-sm spotlight-rotate pointer-events-none"
        style={{
          background: reduced
            ? 'rgba(184,138,154,0.16)'
            : `conic-gradient(from var(--spotlight-angle, 0deg), transparent 0%, rgba(184,138,154,0.35) 18%, rgba(245,230,211,0.18) 36%, transparent 48%, transparent 62%, rgba(184,138,154,0.22) 78%, transparent 100%)`,
        }}
      />
      <div className="relative z-10 w-full h-full bg-void-raised">{children}</div>
    </div>
  )
}
