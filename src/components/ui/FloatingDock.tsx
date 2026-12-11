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
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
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

    const updateActiveByPosition = () => {
      if (isScrollSpyLocked()) return

      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (scrollY + viewportHeight >= docHeight - 80) {
        setActiveSection('contact')
        return
      }

      const probe = scrollY + viewportHeight * 0.36
      let current: SectionId = 'home'

      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + scrollY
        if (probe >= top) {
          current = id
        }
      }

      setActiveSection(current)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollSpyLocked()) return
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId
          if (ids.includes(id)) {
            setActiveSection(id)
          }
        }
      },
      {
        rootMargin: '-32% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    window.addEventListener('scroll', updateActiveByPosition, { passive: true })
    updateActiveByPosition()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateActiveByPosition)
    }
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
        <GlassCard
          live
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
          <GlassTabs<SectionId>
            aria-label="Sections"
            size="md"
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
        </GlassCard>
      </div>
    </nav>
  )
}
