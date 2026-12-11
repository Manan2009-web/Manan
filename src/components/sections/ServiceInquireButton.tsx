'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { AdaptiveGlassButton } from '@/components/ui/AdaptiveGlass'
import { useSmoothScroll } from '@/components/ui/SmoothScrollProvider'

export function ServiceInquireButton() {
  const { scrollToSection } = useSmoothScroll()

  return (
    <AdaptiveGlassButton
      enableWebGL={false}
      material="clear"
      size="sm"
      icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
      onClick={() => scrollToSection('contact')}
    >
      Inquire
    </AdaptiveGlassButton>
  )
}
