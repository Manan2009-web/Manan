'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Restored original Hero rotating keyword mask-reveal:
 * - Overflow-hidden mask container
 * - Outgoing word slides up + scales slightly while crossfading two stacked layers
 *   (sharp layer + pre-blurred static layer, animating ONLY transform and opacity)
 * - Incoming word slides up inside mask with spring-like easing (~500 ms)
 * - Holds ~2.2 s between words; respects prefers-reduced-motion
 */
export function HeroRotatingKeyword({ keywords }: { keywords: readonly string[] }) {
  const [index, setIndex] = useState(0)
  const [prevIndex, setPrevIndex] = useState<number | null>(null)
  const inRef = useRef<HTMLSpanElement>(null)
  const outSharpRef = useRef<HTMLSpanElement>(null)
  const outBlurRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let clearTimer = 0
    const interval = window.setInterval(() => {
      setIndex((curr) => {
        setPrevIndex(curr)
        return (curr + 1) % keywords.length
      })
      clearTimer = window.setTimeout(() => setPrevIndex(null), 540)
    }, 2200)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(clearTimer)
    }
  }, [keywords.length])

  useEffect(() => {
    if (prevIndex === null) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const easeSpring = 'cubic-bezier(0.22, 1.12, 0.36, 1)'
    const duration = 500

    inRef.current?.animate(
      [
        { opacity: 0, transform: 'translate3d(0, 108%, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      ],
      { duration, easing: easeSpring, fill: 'both' },
    )

    outSharpRef.current?.animate(
      [
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        { opacity: 0, transform: 'translate3d(0, -95%, 0) scale(0.94)' },
      ],
      { duration: 360, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'both' },
    )

    outBlurRef.current?.animate(
      [
        { opacity: 0, transform: 'translate3d(0, 0, 0) scale(1)' },
        { opacity: 0.78, transform: 'translate3d(0, -48%, 0) scale(0.97)', offset: 0.45 },
        { opacity: 0, transform: 'translate3d(0, -100%, 0) scale(0.94)' },
      ],
      { duration: 420, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'both' },
    )
  }, [index, prevIndex])

  return (
    <span className="relative inline-grid overflow-hidden align-bottom pb-[0.06em]">
      {prevIndex !== null ? (
        <>
          <span
            ref={outSharpRef}
            aria-hidden
            className="pointer-events-none col-start-1 row-start-1 inline-block bg-gradient-to-b from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent"
          >
            {keywords[prevIndex]}
          </span>
          {/* Statically pre-blurred layer crossfading opacity + transform only */}
          <span
            ref={outBlurRef}
            aria-hidden
            style={{ filter: 'blur(5px)' }}
            className="pointer-events-none col-start-1 row-start-1 inline-block text-neutral-300 opacity-0"
          >
            {keywords[prevIndex]}
          </span>
        </>
      ) : null}

      <span
        ref={inRef}
        className="col-start-1 row-start-1 inline-block bg-gradient-to-b from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent"
      >
        {keywords[index]}
      </span>
    </span>
  )
}
