'use client'

import { useEffect, useRef, useState } from 'react'
import { profileConfig } from '@/data/profile'
import { TechLogo } from '@/lib/tech-logos'

export function TechMarquee() {
  const items = profileConfig.techStack
  const sectionRef = useRef<HTMLElement>(null)
  const [inSafeBand, setInSafeBand] = useState(true)

  // Freeze marquee animation when offscreen or passing behind the fixed bottom dock
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setInSafeBand(entry.isIntersecting)
      },
      { rootMargin: '0px 0px -96px 0px', threshold: 0.05 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Technology stack"
      className="border-y border-white/[0.08] bg-white/[0.015] py-7"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div
          className={`marquee-group relative overflow-hidden ${inSafeBand ? '' : 'marquee-paused'}`}
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        >
          <div className="animate-tech-marquee flex w-max items-center">
            {[0, 1].map((loopIndex) => (
              <div
                key={loopIndex}
                aria-hidden={loopIndex === 1}
                className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
              >
                {items.map((tech) => (
                  <div
                    key={`${loopIndex}-${tech.key}`}
                    className="flex items-center gap-2.5 text-neutral-400 transition-colors duration-200 hover:text-white"
                  >
                    <TechLogo tech={tech.key} className="size-4 shrink-0" />
                    <span className="text-sm font-medium tracking-tight whitespace-nowrap">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
