'use client'

import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Content-first reveal wrapper: visible by default (opacity: 1 in SSR & no-JS).
 * Progressive scroll reveal uses pure CSS animation-timeline: view() via .scroll-reveal.
 */
export function MaskReveal({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return <div className={`scroll-reveal ${className}`}>{children}</div>
}

/**
 * Apple-style icon crossfade with scale + blur (never a hard swap).
 */
export function IconCrossfade({
  iconKey,
  children,
  className = 'inline-flex items-center justify-center',
}: {
  iconKey: string
  children: ReactNode
  className?: string
}) {
  const reduced = useReducedMotion()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.span
        key={iconKey}
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.72, filter: 'blur(4px)' }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.72, filter: 'blur(4px)' }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </m.span>
    </AnimatePresence>
  )
}
