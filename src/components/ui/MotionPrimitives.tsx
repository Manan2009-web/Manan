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
 * Lightweight CSS transform + opacity icon crossfade (zero JS runtime overhead).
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
  return (
    <span
      key={iconKey}
      className={`transition-transform duration-150 ease-out ${className}`}
    >
      {children}
    </span>
  )
}
