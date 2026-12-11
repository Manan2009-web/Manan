'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon, Cancel01Icon, GithubIcon } from '@hugeicons/core-free-icons'
import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { AdaptiveGlassButton, AdaptiveGlassCard } from '@/components/ui/AdaptiveGlass'
import type { ProjectItem } from '@/data/projects'
import { TechLogo } from '@/lib/tech-logos'

const loadDomAnimation = () => import('framer-motion').then((mod) => mod.domAnimation)

export default function WorkProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null
  onClose: () => void
}) {
  const reduced = useReducedMotion()

  return (
    <LazyMotion features={loadDomAnimation} strict>
      <AnimatePresence>
        {project && (
          <m.div
            key="work-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="expanded-project-title"
          >
            <m.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <AdaptiveGlassCard
                priority={95}
                tint={0.72}
                blur={10}
                alwaysInView
                className="concentric-card w-full"
              >
                <div className="concentric-frame relative overflow-hidden border border-white/10 bg-[#0d0d0f] p-1.5 sm:p-2">
                  <div className="flex items-center justify-between px-2.5 pt-1 pb-2">
                    <div className="flex items-center gap-1.5" aria-hidden>
                      <span className="size-2 rounded-full bg-white/20" />
                      <span className="size-2 rounded-full bg-white/20" />
                      <span className="size-2 rounded-full bg-white/20" />
                    </div>
                    <span className="rounded-full border border-white/8 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-neutral-400">
                      {project.domain}
                    </span>
                    <span className="w-8" aria-hidden />
                  </div>
                  <div className="concentric-screen relative aspect-[16/9] min-h-[180px] w-full overflow-hidden border border-white/[0.07] bg-[#0c0c0e]">
                    <Image
                      src={project.screenshot}
                      alt={`${project.name} preview screenshot`}
                      width={1200}
                      height={750}
                      placeholder="blur"
                      blurDataURL={project.blurDataURL}
                      sizes="(max-width: 768px) 100vw, 640px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="px-3 pt-5 pb-3 sm:px-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3
                        id="expanded-project-title"
                        className="text-2xl font-semibold tracking-tight text-white"
                      >
                        {project.name}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-400">
                        {project.role} · {project.domain}
                      </p>
                    </div>

                    <AdaptiveGlassButton
                      enableWebGL={false}
                      material="clear"
                      size="sm"
                      aria-label="Close project details"
                      className="w-8 px-0!"
                      onClick={onClose}
                    >
                      <HugeiconsIcon icon={Cancel01Icon} />
                    </AdaptiveGlassButton>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-200 sm:text-base">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3 text-neutral-300">
                    {project.tech.map((techKey) => (
                      <span
                        key={techKey}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs"
                      >
                        <TechLogo tech={techKey} className="size-3.5" />
                        <span className="capitalize">{techKey}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <AdaptiveGlassButton
                      asChild
                      enableWebGL={false}
                      material="tinted"
                      size="md"
                      className="bg-neutral-100 text-neutral-950 hover:bg-white"
                      icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        Open Live Preview
                      </a>
                    </AdaptiveGlassButton>

                    <AdaptiveGlassButton
                      asChild
                      enableWebGL={false}
                      material="clear"
                      size="md"
                      icon={<HugeiconsIcon icon={GithubIcon} />}
                      iconPosition="start"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        View Source
                      </a>
                    </AdaptiveGlassButton>
                  </div>
                </div>
              </AdaptiveGlassCard>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  )
}
