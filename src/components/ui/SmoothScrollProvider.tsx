'use client'

import { LazyMotion, MotionConfig } from 'framer-motion'
import { createContext, useCallback, useContext, useRef, type ReactNode } from 'react'
import { GlassBudgetProvider } from '@/lib/glass-budget'
import type { SectionId } from '@/data/site'
import { IdleToasterHost } from './AdaptiveGlass'

const loadDomAnimation = () => import('framer-motion').then((mod) => mod.domAnimation)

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
  const spyLockUntilRef = useRef(0)

  const lockScrollSpy = useCallback((durationMs = 750) => {
    spyLockUntilRef.current = performance.now() + durationMs
  }, [])

  const isScrollSpyLocked = useCallback(() => {
    return performance.now() < spyLockUntilRef.current
  }, [])

  const scrollToSection = useCallback(
    (id: SectionId) => {
      const target = document.getElementById(id)
      if (!target) return

      lockScrollSpy(750)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      })
    },
    [lockScrollSpy],
  )

  return (
    <LazyMotion features={loadDomAnimation} strict>
      <MotionConfig reducedMotion="user">
        <GlassBudgetProvider>
          <ScrollContext.Provider value={{ scrollToSection, lockScrollSpy, isScrollSpyLocked }}>
            {children}
            <IdleToasterHost />
          </ScrollContext.Provider>
        </GlassBudgetProvider>
      </MotionConfig>
    </LazyMotion>
  )
}
