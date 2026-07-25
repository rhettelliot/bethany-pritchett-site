'use client'

import { useEffect, useRef } from 'react'

const DUST_COUNT = 40

interface Particle {
  x: number
  y: number
  size: number
  speedY: number
  speedX: number
  opacity: number
  phase: number
}

/**
 * Floating rose dust particles.
 *
 * Subtle, pollen-like motes that drift upward through the page. Rendered on a
 * single full-screen canvas so the particles can span section boundaries
 * without extra DOM. Very low opacity and small size keep it atmospheric
 * rather than distracting.
 */
export function RoseDust() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const rafRef = useRef<number | null>(null)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let active = true
    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    particlesRef.current = Array.from({ length: DUST_COUNT }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.6 + 0.4,
      speedY: Math.random() * 0.25 + 0.05,
      speedX: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.18 + 0.06,
      phase: Math.random() * Math.PI * 2,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const time = performance.now() * 0.001

      for (const p of particlesRef.current) {
        const drift = Math.sin(time + p.phase) * 0.15
        p.y -= p.speedY
        p.x += p.speedX + drift

        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(184,138,154,${p.opacity})`
        ctx.fill()
      }

      if (active) {
        rafRef.current = requestAnimationFrame(draw)
      }
    }

    window.addEventListener('resize', resize, { passive: true })
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      active = false
      window.removeEventListener('resize', resize)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[45]"
      style={{ opacity: 0.9 }}
    />
  )
}
