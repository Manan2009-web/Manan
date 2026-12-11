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
import { AdaptiveGlassTabs } from '@/components/ui/AdaptiveGlass'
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

    // Single IntersectionObserver for scroll-spy: no scroll listener, no layout reads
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

        if (bestId) {
          setActiveSection(bestId)
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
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
      <div className="pointer-events-auto rounded-full border border-white/25 bg-white/[0.08] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150">
        <AdaptiveGlassTabs<SectionId>
          aria-label="Sections"
          priority={100}
          value={activeSection}
          onValueChange={handleSelect}
          highlightClassName="bg-white/20 dark:bg-white/18"
          className="bg-transparent! p-0! dark:bg-transparent!"
          options={siteConfig.navItems.map((item) => ({
            value: item.id,
            'aria-label': item.label,
            icon: <HugeiconsIcon icon={NAV_ICONS[item.id]} />,
            label: isMobile ? undefined : item.label,
          }))}
        />
      </div>
    </nav>
  )
}
