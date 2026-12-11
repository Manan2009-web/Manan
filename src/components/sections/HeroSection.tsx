'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon, Location01Icon } from '@hugeicons/core-free-icons'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { AdaptiveGlassButton } from '@/components/ui/AdaptiveGlass'
import { useSmoothScroll } from '@/components/ui/SmoothScrollProvider'
import { profileConfig } from '@/data/profile'

export function HeroSection() {
  const [keywordIndex, setKeywordIndex] = useState(0)
  const reduced = useReducedMotion()
  const { scrollToSection } = useSmoothScroll()

  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => {
      setKeywordIndex((prev) => (prev + 1) % profileConfig.rotatingKeywords.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [reduced])

  const currentKeyword = profileConfig.rotatingKeywords[keywordIndex]

  return (
    <section
      id="home"
      className="relative flex min-h-[88svh] scroll-mt-0 items-center px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-24"
    >
      {/* Static real-DOM light mesh behind the hero controls so clear glass refracts */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[32rem] w-[min(92vw,58rem)] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 38% 48%, rgba(255,255,255,0.11) 0%, rgba(212,212,216,0.04) 48%, transparent 76%)',
        }}
      />

      <div className="mx-auto w-full max-w-5xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-medium text-neutral-300">
            <HugeiconsIcon icon={Location01Icon} className="size-3.5 text-neutral-400" />
            {profileConfig.location}
          </span>
          <span className="text-xs font-medium tracking-wide text-neutral-400">
            {profileConfig.name} · {profileConfig.role}
          </span>
        </div>

        <h1 className="mt-7 max-w-4xl text-[clamp(2.2rem,5.4vw,4.35rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-white">
          <span>{profileConfig.headlinePrefix} </span>
          <span className="relative inline-grid align-bottom">
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={currentKeyword}
                initial={
                  reduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: 14,
                        filter: 'blur(6px)',
                        clipPath: 'inset(0% 0% 100% 0%)',
                      }
                }
                animate={
                  reduced
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        y: 0,
                        filter: 'blur(0px)',
                        clipPath: 'inset(0% 0% 0% 0%)',
                      }
                }
                exit={
                  reduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: -14,
                        filter: 'blur(6px)',
                        clipPath: 'inset(100% 0% 0% 0%)',
                      }
                }
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="col-start-1 row-start-1 inline-block bg-gradient-to-b from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent"
              >
                {currentKeyword}
              </m.span>
            </AnimatePresence>
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
          {profileConfig.audienceLine}
        </p>

        <p className="mt-3 max-w-2xl font-mono text-xs tracking-tight text-neutral-500 sm:text-[13px]">
          {profileConfig.credibilityLine}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <AdaptiveGlassButton
            material="tinted"
            size="lg"
            priority={90}
            className="bg-neutral-100 text-neutral-950 hover:bg-white"
            icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
            onClick={() => scrollToSection('contact')}
          >
            {profileConfig.primaryCtaLabel}
          </AdaptiveGlassButton>

          <AdaptiveGlassButton
            material="clear"
            size="lg"
            priority={90}
            tint={0.22}
            onClick={() => scrollToSection('work')}
          >
            {profileConfig.secondaryCtaLabel}
          </AdaptiveGlassButton>
        </div>
      </div>
    </section>
  )
}
