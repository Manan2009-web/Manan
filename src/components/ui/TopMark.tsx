'use client'

import Image from 'next/image'
import { siteConfig } from '@/data/site'
import { useSmoothScroll } from './SmoothScrollProvider'

/**
 * Minimal top-left name/studio mark — intentionally NOT a big top header.
 */
export function TopMark() {
  const { scrollToSection } = useSmoothScroll()

  return (
    <div className="pointer-events-none fixed top-0 left-0 z-40 p-5 sm:px-8 sm:py-6">
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault()
          scrollToSection('home')
        }}
        className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full px-1 py-0.5 text-sm font-semibold tracking-tight text-white/90 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
      >
        <Image
          src="/manan-avatar.png"
          alt="Manan Dabgar"
          width={32}
          height={32}
          priority
          className="size-8 shrink-0 rounded-full object-cover ring-1 ring-white/20"
        />
        <span>{siteConfig.brandMark}</span>
        <span className="hidden text-xs font-normal text-neutral-400 sm:inline">D&amp;C Partners</span>
      </a>
    </div>
  )
}
