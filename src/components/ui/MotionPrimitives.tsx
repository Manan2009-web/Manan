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
