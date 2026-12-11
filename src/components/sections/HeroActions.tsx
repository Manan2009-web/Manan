'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { AdaptiveGlassButton } from '@/components/ui/AdaptiveGlass'
import { useSmoothScroll } from '@/components/ui/SmoothScrollProvider'

export function HeroActions({
  primaryLabel,
  secondaryLabel,
}: {
  primaryLabel: string
  secondaryLabel: string
}) {
  const { scrollToSection } = useSmoothScroll()

  return (
    <div className="mt-9 flex flex-wrap items-center gap-3">
      <AdaptiveGlassButton
        material="tinted"
        size="lg"
        priority={90}
        className="bg-neutral-100 text-neutral-950 hover:bg-white"
        icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
        onClick={() => scrollToSection('contact')}
      >
        {primaryLabel}
      </AdaptiveGlassButton>

      <AdaptiveGlassButton
        material="clear"
        size="lg"
        priority={90}
        tint={0.22}
        onClick={() => scrollToSection('work')}
      >
        {secondaryLabel}
      </AdaptiveGlassButton>
    </div>
  )
}
