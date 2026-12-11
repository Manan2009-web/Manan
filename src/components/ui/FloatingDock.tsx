'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import {
  Folder01Icon,
  Home01Icon,
  Layers01Icon,
  Mail01Icon,
  WorkHistoryIcon,
} from '@hugeicons/core-free-icons'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { AdaptiveGlassCard, AdaptiveGlassTabs } from '@/components/ui/AdaptiveGlass'
import { siteConfig, type SectionId } from '@/data/site'
import { useSmoothScroll } from './SmoothScrollProvider'

const MOBILE_QUERY = '(max-width: 639px)'

const subscribeMobile = (onChange: () => void) => {
  const mq = window.matchMedia(MOBILE_QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

const getMobileSnapshot = () => window.matchMedia(MOBILE_QUERY).matches
const getMobileServerSnapshot = () => false

const NAV_ICONS: Record<SectionId, typeof Home01Icon> = {
  home: Home01Icon,
  work: Folder01Icon,
  experience: WorkHistoryIcon,
  services: Layers01Icon,
  contact: Mail01Icon,
}

export function FloatingDock() {
  const [activeSection, setActiveSection] = useState<SectionId>('home')
  const { scrollToSection, isScrollSpyLocked } = useSmoothScroll()
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getMobileServerSnapshot,
  )

  useEffect(() => {
    const ids = siteConfig.navItems.map((item) => item.id)
    const ratios = new Map<SectionId, number>(ids.map((id) => [id, 0]))

    // Single IntersectionObserver for scroll-spy: zero scroll listeners, zero layout reads
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId
          if (ratios.has(id)) {
            ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0)
          }
        }

        if (isScrollSpyLocked()) return

        let bestId: SectionId | null = null
        let bestRatio = 0
        for (const id of ids) {
          const ratio = ratios.get(id) ?? 0
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }

        // At bottom of page, prefer Contact if it has any intersection
        const contactRatio = ratios.get('contact') ?? 0
        if (contactRatio > 0.15) {
          bestId = 'contact'
        }

        if (bestId) {
          setActiveSection(bestId)
        }
      },
      {
        rootMargin: '-18% 0px -24% 0px',
        threshold: [0, 0.1, 0.25, 0.45],
      },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [isScrollSpyLocked])

  const handleSelect = (next: SectionId) => {
    setActiveSection(next)
    scrollToSection(next)
  }

  return (
    <nav
      aria-label="Primary navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <div className="pointer-events-auto">
        <AdaptiveGlassCard
          priority={100}
          alwaysInView
          containLayout={false}
          blur={0}
          tint={0.22}
          optics={{
            light: 0.75,
            refraction: 1.25,
            borderColor: '#ffffff',
            borderAlpha: 0.55,
            borderWidth: 1,
          }}
          className="rounded-full p-1"
        >
          <AdaptiveGlassTabs<SectionId>
            aria-label="Sections"
            priority={100}
            value={activeSection}
            onValueChange={handleSelect}
            highlightClassName="bg-white/15 dark:bg-white/14"
            className="bg-transparent! p-0! dark:bg-transparent!"
            options={siteConfig.navItems.map((item) => ({
              value: item.id,
              'aria-label': item.label,
              icon: <HugeiconsIcon icon={NAV_ICONS[item.id]} />,
              label: isMobile ? undefined : item.label,
            }))}
          />
        </AdaptiveGlassCard>
      </div>
    </nav>
  )
}
