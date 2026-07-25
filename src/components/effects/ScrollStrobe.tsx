'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

/**
 * Subtle scroll-speed synced rose strobe.
 *
 * A near-black overlay briefly brightens with a dusty-rose tint as the user
 * scrolls faster, like a soft film flicker caught in late-afternoon light.
 * Intentionally restrained: max opacity stays low, falloff is long, and the
 * effect is disabled for reduced-motion preferences.
 */
export function ScrollStrobe() {
  const reduced = useReducedMotion()
  const veilRef = useRef<HTMLDivElement>(null)
  const velocityRef = useRef(0)
  const lastRef = useRef({ x: 0, y: 0, t: 0 })
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (reduced) return

    let active = true
    const decay = 0.92
    const maxVeil = 0.14
    const gain = 0.0035

    const onScroll = () => {
      const now = performance.now()
      const dx = window.scrollX - lastRef.current.x
      const dy = window.scrollY - lastRef.current.y
      const dt = Math.max(1, now - lastRef.current.t)
      const speed = Math.sqrt(dx * dx + dy * dy) / dt
      velocityRef.current = Math.min(velocityRef.current + speed * gain, 1)
      lastRef.current = { x: window.scrollX, y: window.scrollY, t: now }
    }

    const tick = () => {
      velocityRef.current *= decay
      const veil = Math.min(velocityRef.current, 1) * maxVeil
      if (veilRef.current) {
        veilRef.current.style.opacity = String(veil)
      }
      if (active || velocityRef.current > 0.001) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      active = false
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <div
      ref={veilRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[60]"
      style={{
        opacity: 0,
        background:
          'radial-gradient(ellipse at 50% 40%, rgba(184,138,154,0.18) 0%, rgba(0,0,0,0.06) 55%, transparent 100%)',
        mixBlendMode: 'screen',
        transition: 'opacity 0.05s linear',
      }}
    />
  )
}
