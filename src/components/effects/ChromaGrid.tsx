'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

/**
 * ChromaGrid
 *
 * A full-bleed SVG grid overlay with a soft rose/cream gradient wash. The grid
 * lines subtly shift hue near the cursor, like a faint chromatic aberration
 * caught in glass.
 */
export function ChromaGrid({ className }: { className?: string }) {
  const reduced = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (reduced || !svgRef.current) return
    const svg = svgRef.current
    const onMove = (e: MouseEvent) => {
      const rect = svg.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      svg.style.setProperty('--glow-x', `${x}%`)
      svg.style.setProperty('--glow-y', `${y}%`)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced])

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          ['--glow-x' as string]: '50%',
          ['--glow-y' as string]: '50%',
          opacity: 0.55,
        }}
      >
        <defs>
          <linearGradient id="chromaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B88A9A" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#F5E6D3" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#B88A9A" stopOpacity="0.28" />
          </linearGradient>
          <radialGradient id="chromaGlow" cx="var(--glow-x)" cy="var(--glow-y)" r="40%">
            <stop offset="0%" stopColor="#B88A9A" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#B88A9A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#chromaGlow)" />

        {Array.from({ length: 12 }).map((_, i) => {
          const x = (i + 1) * (100 / 13)
          return (
            <line
              key={`v-${i}`}
              x1={`${x}%`}
              y1="0"
              x2={`${x}%`}
              y2="100%"
              stroke="url(#chromaGrad)"
              strokeWidth="0.8"
            />
          )
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const y = (i + 1) * (100 / 9)
          return (
            <line
              key={`h-${i}`}
              x1="0"
              y1={`${y}%`}
              x2="100%"
              y2={`${y}%`}
              stroke="url(#chromaGrad)"
              strokeWidth="0.8"
            />
          )
        })}
      </svg>
    </div>
  )
}
