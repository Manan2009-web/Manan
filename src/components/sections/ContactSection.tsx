import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowUpRight01Icon,
  GithubIcon,
  Linkedin01Icon,
  NewTwitterIcon,
} from '@hugeicons/core-free-icons'
import { ContactActions } from '@/components/sections/ContactActions'
import { MaskReveal } from '@/components/ui/MotionPrimitives'
import { profileConfig, type SocialLink } from '@/data/profile'

const SOCIAL_ICONS: Record<string, typeof GithubIcon> = {
  GitHub: GithubIcon,
  LinkedIn: Linkedin01Icon,
  'X / Twitter': NewTwitterIcon,
}

export function ContactSection() {
  return (
    <section id="contact" className="section-perf relative scroll-mt-10 px-5 py-24 sm:px-8 sm:py-32">
      {/* Static real-DOM spotlight behind the contact controls */}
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

        <MaskReveal>
          <ContactActions
            email={profileConfig.contact.email}
            bookingUrl={profileConfig.contact.bookingUrl}
            bookingLabel={profileConfig.contact.bookingLabel}
            whatsappUrl={profileConfig.contact.whatsappUrl}
            whatsappLabel={profileConfig.contact.whatsappLabel}
          />
        </MaskReveal>

        <MaskReveal>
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
