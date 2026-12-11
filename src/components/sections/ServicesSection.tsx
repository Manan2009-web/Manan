'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { AdaptiveGlassButton, AdaptiveGlassCard } from '@/components/ui/AdaptiveGlass'
import { MaskReveal } from '@/components/ui/MotionPrimitives'
import { useSmoothScroll } from '@/components/ui/SmoothScrollProvider'
import { servicesConfig } from '@/data/services'

export function ServicesSection() {
  const { scrollToSection } = useSmoothScroll()

  return (
    <section id="services" className="section-perf scroll-mt-10 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <MaskReveal>
          <p className="font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase">
            {servicesConfig.eyebrow}
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            {servicesConfig.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            {servicesConfig.subheading}
          </p>
        </MaskReveal>

        <div className="relative mt-12">
          {/* Static real-DOM light behind cards so clear glass surfaces refract */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-80 w-[min(90vw,54rem)] -translate-x-1/2 -translate-y-1/2"
            style={{
              background:
                'radial-gradient(ellipse 68% 60% at 50% 50%, rgba(255,255,255,0.09) 0%, rgba(212,212,216,0.03) 55%, transparent 80%)',
            }}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesConfig.items.map((service) => (
              <MaskReveal key={service.id} className="h-full">
                <AdaptiveGlassCard
                  priority={50}
                  tint={0.5}
                  blur={4}
                  className="flex h-full flex-col justify-between rounded-[24px] p-5 sm:p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold tracking-tight text-white">
                        {service.title}
                      </h3>
                      <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-xs text-neutral-200 tabular-nums">
                        {service.startingPrice}
                      </span>
                    </div>

                    <p className="mt-1.5 font-mono text-[11px] tracking-wide text-neutral-500 uppercase">
                      Typical turnaround: {service.timelineHint}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    <AdaptiveGlassButton
                      enableWebGL={false}
                      material="clear"
                      size="sm"
                      icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
                      onClick={() => scrollToSection('contact')}
                    >
                      Inquire
                    </AdaptiveGlassButton>
                  </div>
                </AdaptiveGlassCard>
              </MaskReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
