'use client'

import { forwardRef, useEffect, useRef } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

/**
 * CurtainReveal
 *
 * A section wrapper that hides its children behind a soft dusty-rose curtain
 * until it enters the viewport, then the curtain scales away to reveal the
 * content beneath.
 */
export const CurtainReveal = forwardRef<
  HTMLElement,
  {
    children: React.ReactNode
    className?: string
    id?: string
  } & React.HTMLAttributes<HTMLElement>
>(function CurtainReveal({ children, className, id, ...props }, forwardedRef) {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const curtainRef = useRef<HTMLDivElement>(null)
  const revealedRef = useRef(false)

  useEffect(() => {
    const section = sectionRef.current
    const curtain = curtainRef.current
    if (!section || !curtain) return

    if (reduced) {
      curtain.style.opacity = '0'
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !revealedRef.current) {
            revealedRef.current = true
            ;(async () => {
              const gsap = (await import('gsap')).default
              gsap.to(curtain, {
                scaleY: 0,
                duration: 1.2,
                ease: 'power3.inOut',
                transformOrigin: '50% 0%',
              })
            })()
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    )

    io.observe(section)
    return () => io.disconnect()
  }, [reduced])

  const setRefs = (el: HTMLElement | null) => {
    ;(sectionRef as React.MutableRefObject<HTMLElement | null>).current = el
    if (typeof forwardedRef === 'function') {
      forwardedRef(el)
    } else if (forwardedRef) {
      // eslint-disable-next-line @typescript-eslint/no-extra-semi
      ;(forwardedRef as React.MutableRefObject<HTMLElement | null>).current = el
    }
  }

  return (
    <section
      {...props}
      ref={setRefs}
      id={id}
      className={`relative overflow-hidden ${className || ''}`}
    >
      {children}
      <div
        ref={curtainRef}
        className="absolute inset-0 z-20 origin-top pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(184,138,154,0.42) 0%, rgba(184,138,154,0.18) 60%, rgba(0,0,0,0.2) 100%)',
          backdropFilter: 'blur(1px)',
        }}
      />
    </section>
  )
})

CurtainReveal.displayName = 'CurtainReveal'
