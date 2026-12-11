'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight02Icon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  WhatsappIcon,
} from '@hugeicons/core-free-icons'
import { useRef, useState } from 'react'
import { AdaptiveGlassButton } from '@/components/ui/AdaptiveGlass'

export function ContactActions({
  email,
  bookingUrl,
  bookingLabel,
  whatsappUrl,
  whatsappLabel,
}: {
  email: string
  bookingUrl: string
  bookingLabel: string
  whatsappUrl: string
  whatsappLabel: string
}) {
  const [copied, setCopied] = useState(false)
  const pulseRef = useRef<HTMLDivElement>(null)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        pulseRef.current?.animate(
          [
            { transform: 'scale(1)' },
            { transform: 'scale(1.035)' },
            { transform: 'scale(1)' },
          ],
          { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        )
      }

      const { toast } = await import('@/components/liquid-glass/glass-toast')
      toast.success('Email copied', { description: email })
    } catch {
      const { toast } = await import('@/components/liquid-glass/glass-toast')
      toast.error('Copy failed', { description: email })
    }
  }

  return (
    <div className="mt-9 flex flex-wrap items-center gap-3">
      {/* One solid primary CTA per view */}
      <AdaptiveGlassButton
        asChild
        priority={50}
        material="tinted"
        size="lg"
        className="bg-neutral-100 text-neutral-950 hover:bg-white"
        icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
      >
        <a
          href={`mailto:${email}?subject=${encodeURIComponent(
            'Project Inquiry — D&C Partners',
          )}`}
        >
          Start a Project
        </a>
      </AdaptiveGlassButton>

      {/* Click-to-copy email with transform+opacity compositor icon crossfade */}
      <div ref={pulseRef} className="inline-flex">
        <AdaptiveGlassButton
          priority={50}
          material="clear"
          size="lg"
          tint={0.22}
          onClick={handleCopyEmail}
          icon={
            <span className="relative inline-grid size-[18px] place-items-center">
              <span
                className={`col-start-1 row-start-1 inline-flex transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none ${
                  copied ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
                }`}
              >
                <HugeiconsIcon icon={Copy01Icon} />
              </span>
              <span
                className={`col-start-1 row-start-1 inline-flex transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none ${
                  copied ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                }`}
              >
                <HugeiconsIcon icon={CheckmarkCircle02Icon} />
              </span>
            </span>
          }
          iconPosition="start"
        >
          {copied ? 'Copied!' : email}
        </AdaptiveGlassButton>
      </div>

      <AdaptiveGlassButton
        asChild
        priority={50}
        material="clear"
        size="lg"
        tint={0.22}
        icon={<HugeiconsIcon icon={Calendar03Icon} />}
        iconPosition="start"
      >
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
          {bookingLabel}
        </a>
      </AdaptiveGlassButton>

      <AdaptiveGlassButton
        asChild
        priority={50}
        material="clear"
        size="lg"
        tint={0.22}
        icon={<HugeiconsIcon icon={WhatsappIcon} />}
        iconPosition="start"
      >
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          {whatsappLabel}
        </a>
      </AdaptiveGlassButton>
    </div>
  )
}
