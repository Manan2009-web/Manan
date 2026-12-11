import { HugeiconsIcon } from '@hugeicons/react'
import { Location01Icon } from '@hugeicons/core-free-icons'
import { HeroActions } from '@/components/sections/HeroActions'
import { HeroRotatingKeyword } from '@/components/sections/HeroRotatingKeyword'
import { profileConfig } from '@/data/profile'

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[88svh] scroll-mt-0 items-center px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-24"
    >
      {/* Static real-DOM light mesh behind the hero controls so clear glass refracts */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[32rem] w-[min(92vw,58rem)] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 38% 48%, rgba(255,255,255,0.11) 0%, rgba(212,212,216,0.04) 48%, transparent 76%)',
        }}
      />

      <div className="mx-auto w-full max-w-5xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-medium text-neutral-300">
            <HugeiconsIcon icon={Location01Icon} className="size-3.5 text-neutral-400" />
            {profileConfig.location}
          </span>
          <span className="text-xs font-medium tracking-wide text-neutral-400">
            {profileConfig.name} · {profileConfig.role}
          </span>
        </div>

        <h1 className="mt-7 max-w-4xl text-[clamp(2.2rem,5.4vw,4.35rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-white">
          <span>{profileConfig.headlinePrefix} </span>
          <HeroRotatingKeyword keywords={profileConfig.rotatingKeywords} />
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
          {profileConfig.audienceLine}
        </p>

        <p className="mt-3 max-w-2xl font-mono text-xs tracking-tight text-neutral-500 sm:text-[13px]">
          {profileConfig.credibilityLine}
        </p>

        <HeroActions
          primaryLabel={profileConfig.primaryCtaLabel}
          secondaryLabel={profileConfig.secondaryCtaLabel}
        />
      </div>
    </section>
  )
}
