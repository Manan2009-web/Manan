'use client'

import { AdaptiveGlassAccordion } from '@/components/ui/AdaptiveGlass'
import { MaskReveal } from '@/components/ui/MotionPrimitives'
import { faqConfig } from '@/data/faq'

export function FaqSection() {
  return (
    <section id="faq" className="section-perf scroll-mt-10 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <MaskReveal>
            <p className="font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase">
              {faqConfig.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              {faqConfig.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base">
              Quick answers on scope, timing, and working together through D&amp;C Partners.
            </p>
          </MaskReveal>

          <MaskReveal>
            <div className="relative isolate">
              {/* Static real-DOM radial backdrop behind accordion tiles */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-4 -z-10"
                style={{
                  background:
                    'radial-gradient(ellipse 72% 66% at 50% 50%, rgba(255,255,255,0.09) 0%, rgba(212,212,216,0.025) 55%, transparent 80%)',
                }}
              />

              <AdaptiveGlassAccordion
                items={faqConfig.items}
                defaultOpenId={faqConfig.items[0].id}
                priority={40}
              />
            </div>
          </MaskReveal>
        </div>
      </div>
    </section>
  )
}
