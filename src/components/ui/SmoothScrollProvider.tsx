'use client'

import Lenis from 'lenis'
import { MotionConfig } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react'
import { setGlassTempo } from '@/components/liquid-glass'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'
import type { SectionId } from '@/data/site'

interface ScrollContextValue {
  scrollToSection: (id: SectionId) => void
  lockScrollSpy: (durationMs?: number) => void
  isScrollSpyLocked: () => boolean
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollToSection: () => {},
  lockScrollSpy: () => {},
  isScrollSpyLocked: () => false,
})

export function useSmoothScroll() {
  return useContext(ScrollContext)
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const spyLockUntilRef = useRef(0)

  useEffect(() => {
    setGlassTempo('quick')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    })

    lenisRef.current = lenis
    let rafId = 0

    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const lockScrollSpy = useCallback((durationMs = 950) => {
    spyLockUntilRef.current = performance.now() + durationMs
  }, [])

  const isScrollSpyLocked = useCallback(() => {
    return performance.now() < spyLockUntilRef.current
  }, [])

  const scrollToSection = useCallback(
    (id: SectionId) => {
      const target = document.getElementById(id)
      if (!target) return

      lockScrollSpy(950)

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: id === 'home' ? 0 : -36,
          duration: 0.9,
        })
      } else {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      }
    },
    [lockScrollSpy],
  )

  return (
    <MotionConfig reducedMotion="user">
      <ScrollContext.Provider value={{ scrollToSection, lockScrollSpy, isScrollSpyLocked }}>
        {children}
        <GlassToaster side="top" align="end" aria-label="Status notifications" />
      </ScrollContext.Provider>
    </MotionConfig>
  )
}
