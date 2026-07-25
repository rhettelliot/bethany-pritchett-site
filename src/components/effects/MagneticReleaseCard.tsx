'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

/**
 * MagneticReleaseCard
 *
 * Wraps the release cover image in a card that magnetically attracts toward the
 * cursor while the pointer is near, then springs back on leave. Adds a subtle
 * chromatic sheen and a soft rose shadow that follows the cursor position.
 */
export function MagneticReleaseCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const reduced = useReducedMotion()
  const cardRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced || !cardRef.current || !innerRef.current) return
    const card = cardRef.current
    const inner = innerRef.current
    let raf: number | null = null
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let sheenX = 50
    let sheenY = 50

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const animate = () => {
      currentX = lerp(currentX, targetX, 0.09)
      currentY = lerp(currentY, targetY, 0.09)
      const clampedX = Math.round(currentX * 100) / 100
      const clampedY = Math.round(currentY * 100) / 100
      card.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`
      inner.style.setProperty('--sheen-x', `${sheenX}%`)
      inner.style.setProperty('--sheen-y', `${sheenY}%`)
      if (
        Math.abs(targetX - currentX) > 0.05 ||
        Math.abs(targetY - currentY) > 0.05
      ) {
        raf = requestAnimationFrame(animate)
      } else {
        raf = null
      }
    }

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const distX = e.clientX - centerX
      const distY = e.clientY - centerY
      const distance = Math.sqrt(distX * distX + distY * distY)
      const maxDist = 420
      const pull = Math.max(0, 1 - distance / maxDist)

      targetX = distX * pull * 0.35
      targetY = distY * pull * 0.35
      sheenX = ((e.clientX - rect.left) / rect.width) * 100
      sheenY = ((e.clientY - rect.top) / rect.height) * 100

      if (raf === null) raf = requestAnimationFrame(animate)
    }

    const onLeave = () => {
      targetX = 0
      targetY = 0
      if (raf === null) raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <div ref={cardRef} className={className} style={{ willChange: 'transform' }}>
      <div
        ref={innerRef}
        className="relative w-full h-full overflow-hidden magnetic-inner"
        style={{
          ['--sheen-x' as string]: '50%',
          ['--sheen-y' as string]: '50%',
        }}
      >
        {children}
        {!reduced && (
          <div
            className="absolute inset-0 pointer-events-none magnetic-sheen"
            style={{
              background:
                'radial-gradient(circle at var(--sheen-x) var(--sheen-y), rgba(184,138,154,0.14) 0%, transparent 45%)',
              mixBlendMode: 'screen',
            }}
          />
        )}
      </div>
    </div>
  )
}
