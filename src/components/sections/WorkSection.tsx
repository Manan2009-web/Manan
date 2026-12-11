'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon, Cancel01Icon, GithubIcon } from '@hugeicons/core-free-icons'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { MaskReveal } from '@/components/ui/MotionPrimitives'
import { projectsConfig, type ProjectItem } from '@/data/projects'
import { TechLogo } from '@/lib/tech-logos'

function ProjectBrowserFrame({
  project,
  compact = false,
}: {
  project: ProjectItem
  compact?: boolean
}) {
  return (
    <div className="concentric-frame relative overflow-hidden border border-white/10 bg-[#0d0d0f] p-1.5 sm:p-2">
      {/* Browser chrome top bar */}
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

      {/* Concentric inner screenshot container */}
      <div
        className={`concentric-screen relative overflow-hidden border border-white/[0.07] bg-[#080809] ${
          compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
        }`}
      >
        <Image
          src={project.screenshot}
          alt={`${project.name} preview screenshot`}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </div>
    </div>
  )
}

export function WorkSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  return (
    <section id="work" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <MaskReveal>
          <p className="font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase">
            {projectsConfig.eyebrow}
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            {projectsConfig.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            {projectsConfig.subheading}
          </p>
        </MaskReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projectsConfig.items.map((project, index) => (
            <MaskReveal key={project.id} delay={index * 0.05} className="h-full">
              <motion.div
                layoutId={reduced ? undefined : `work-card-${project.id}`}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-full"
              >
                {/* Hover backdrop in real DOM behind the glass card */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-2 -z-10 rounded-[36px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(ellipse 75% 65% at 50% 35%, rgba(255,255,255,0.12) 0%, rgba(212,212,216,0.04) 55%, transparent 80%)',
                  }}
                />

                <GlassCard
                  tint={0.48}
                  blur={4}
                  className="concentric-card flex h-full flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.name} details`}
                      className="block w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:rounded-[19px]"
                    >
                      <ProjectBrowserFrame project={project} compact />
                    </button>

                    <div className="px-3 pt-4 pb-2">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-lg font-semibold tracking-tight text-white">
                          {project.name}
                        </h3>
                        <span className="text-xs font-medium text-neutral-400">
                          {project.role}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                        {project.outcome}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-3 text-neutral-400">
                        {project.tech.map((techKey) => (
                          <span
                            key={techKey}
                            className="inline-flex items-center gap-1.5 text-xs"
                          >
                            <TechLogo tech={techKey} className="size-3.5" />
                            <span className="capitalize">{techKey}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-3 pt-2 pb-2">
                    <div className="flex items-center gap-2">
                      <GlassButton
                        asChild
                        material="clear"
                        size="sm"
                        tint={0.2}
                        icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live
                        </a>
                      </GlassButton>

                      <GlassButton
                        asChild
                        material="clear"
                        size="sm"
                        tint={0.2}
                        icon={<HugeiconsIcon icon={GithubIcon} />}
                        iconPosition="start"
                      >
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          GitHub
                        </a>
                      </GlassButton>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium text-neutral-400 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
                    >
                      Details
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            </MaskReveal>
          ))}
        </div>

        <div className="mt-10 flex justify-start">
          <GlassButton
            asChild
            material="clear"
            size="md"
            tint={0.24}
            icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
          >
            <a
              href={projectsConfig.seeAllUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {projectsConfig.seeAllLabel}
            </a>
          </GlassButton>
        </div>
      </div>

      {/* Shared-layoutId expanded project focus view */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="work-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="expanded-project-title"
          >
            <motion.div
              layoutId={reduced ? undefined : `work-card-${selectedProject.id}`}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <GlassCard
                tint={0.72}
                blur={10}
                className="concentric-card w-full"
              >
                <ProjectBrowserFrame project={selectedProject} />

                <div className="px-3 pt-5 pb-3 sm:px-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3
                        id="expanded-project-title"
                        className="text-2xl font-semibold tracking-tight text-white"
                      >
                        {selectedProject.name}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-400">
                        {selectedProject.role} · {selectedProject.domain}
                      </p>
                    </div>

                    <GlassButton
                      material="clear"
                      size="sm"
                      aria-label="Close project details"
                      className="w-8 px-0!"
                      onClick={() => setSelectedProject(null)}
                    >
                      <HugeiconsIcon icon={Cancel01Icon} />
                    </GlassButton>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-200 sm:text-base">
                    {selectedProject.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3 text-neutral-300">
                    {selectedProject.tech.map((techKey) => (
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
                    <GlassButton
                      asChild
                      material="tinted"
                      size="md"
                      className="bg-neutral-100 text-neutral-950 hover:bg-white"
                      icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
                    >
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open Live Preview
                      </a>
                    </GlassButton>

                    <GlassButton
                      asChild
                      material="clear"
                      size="md"
                      tint={0.22}
                      icon={<HugeiconsIcon icon={GithubIcon} />}
                      iconPosition="start"
                    >
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Source
                      </a>
                    </GlassButton>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
