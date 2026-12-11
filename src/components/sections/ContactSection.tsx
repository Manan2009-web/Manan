'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Calendar03Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  GithubIcon,
  Linkedin01Icon,
  NewTwitterIcon,
  WhatsappIcon,
} from '@hugeicons/core-free-icons'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass'
import { toast } from '@/components/liquid-glass/glass-toast'
import { IconCrossfade, MaskReveal } from '@/components/ui/MotionPrimitives'
import { profileConfig, type SocialLink } from '@/data/profile'

const SOCIAL_ICONS: Record<string, typeof GithubIcon> = {
  GitHub: GithubIcon,
  LinkedIn: Linkedin01Icon,
  'X / Twitter': NewTwitterIcon,
}

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.contact.email)
      setCopied(true)
      toast.success('Email copied', {
        description: profileConfig.contact.email,
      })
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      toast.error('Copy failed', {
        description: profileConfig.contact.email,
      })
    }
  }

  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8 sm:py-32">
      {/* Real DOM spotlight behind the contact controls */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-80 w-[min(90vw,54rem)] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            'radial-gradient(ellipse 68% 56% at 45% 50%, rgba(255,255,255,0.12) 0%, rgba(212,212,216,0.035) 50%, transparent 78%)',
        }}
      />

      <div className="mx-auto max-w-5xl">
        <MaskReveal>
          <p className="font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase">
            Contact
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl sm:leading-[1.08]">
            {profileConfig.contact.heading}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            {profileConfig.contact.subline}
          </p>
        </MaskReveal>

        <MaskReveal delay={0.08}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {/* One solid primary CTA per view */}
            <GlassButton
              asChild
              material="tinted"
              size="lg"
              className="bg-neutral-100 text-neutral-950 hover:bg-white"
              icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
            >
              <a
                href={`mailto:${profileConfig.contact.email}?subject=${encodeURIComponent(
                  'Project Inquiry — D&C Partners',
                )}`}
              >
                Start a Project
              </a>
            </GlassButton>

            {/* Click-to-copy email with crossfade + confirmation pulse */}
            <motion.div
              animate={copied ? { scale: [1, 1.035, 1] } : { scale: 1 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassButton
                material="clear"
                size="lg"
                tint={0.22}
                onClick={handleCopyEmail}
                icon={
                  <IconCrossfade iconKey={copied ? 'copied' : 'copy'}>
                    <HugeiconsIcon
                      icon={copied ? CheckmarkCircle02Icon : Copy01Icon}
                    />
                  </IconCrossfade>
                }
                iconPosition="start"
              >
                {copied ? 'Copied!' : profileConfig.contact.email}
              </GlassButton>
            </motion.div>

            <GlassButton
              asChild
              material="clear"
              size="lg"
              tint={0.22}
              icon={<HugeiconsIcon icon={Call02Icon} />}
              iconPosition="start"
            >
              <a href={`tel:${profileConfig.contact.phone}`}>
                {profileConfig.contact.phone}
              </a>
            </GlassButton>

            <GlassButton
              asChild
              material="clear"
              size="lg"
              tint={0.22}
              icon={<HugeiconsIcon icon={Calendar03Icon} />}
              iconPosition="start"
            >
              <a
                href={profileConfig.contact.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {profileConfig.contact.bookingLabel}
              </a>
            </GlassButton>

            <GlassButton
              asChild
              material="clear"
              size="lg"
              tint={0.22}
              icon={<HugeiconsIcon icon={WhatsappIcon} />}
              iconPosition="start"
            >
              <a
                href={profileConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {profileConfig.contact.whatsappLabel}
              </a>
            </GlassButton>
          </div>
        </MaskReveal>

        <MaskReveal delay={0.14}>
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-8">
            {profileConfig.socials.map((social: SocialLink) => {
              const Icon = SOCIAL_ICONS[social.label] ?? ArrowUpRight01Icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full py-1 text-sm text-neutral-400 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
                >
                  <HugeiconsIcon icon={Icon} className="size-4" />
                  <span>{social.label}</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    className="size-3.5 text-neutral-600"
                  />
                </a>
              )
            })}
          </div>
        </MaskReveal>
      </div>
    </section>
  )
}
