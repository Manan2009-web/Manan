'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon, Cancel01Icon, GithubIcon } from '@hugeicons/core-free-icons'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { toast } from '@/components/liquid-glass/glass-toast'
import { MaskReveal } from '@/components/ui/MotionPrimitives'
import { projectsConfig, type ProjectItem } from '@/data/projects'
import { getTechLabel, TechLogo } from '@/lib/tech-logos'

function isExternalUrl(value: string) {
  return value.startsWith('http://') || value.startsWith('https://')
}

function ProjectBrowserFrame({
  project,
  compact = false,
}: {
  project: ProjectItem
  compact?: boolean
}) {
  const [imgFailed, setImgFailed] = useState(false)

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

      {/* Concentric inner screenshot slot with dark gradient + grid + project name fallback */}
      <div
        className={`concentric-screen relative overflow-hidden border border-white/[0.07] bg-gradient-to-br from-[#141417] via-[#0c0c0e] to-[#060607] ${
          compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
        }`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <span className="text-sm font-medium tracking-tight text-neutral-300 sm:text-base">
            {project.name}
          </span>
          <span className="mt-1 font-mono text-[11px] text-neutral-500">
            public/projects/{project.slug}.png
          </span>
        </div>

        {!imgFailed ? (
          <Image
            src={project.screenshot}
            alt={`${project.name} preview screenshot`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={() => setImgFailed(true)}
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : null}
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

  const handlePlaceholderLink = (label: string, value: string) => {
    toast.info(`${label} pending`, {
      description: value,
    })
  }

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
                      className="block w-full cursor-pointer text-left outline-none focus-visible:rounded-[19px] focus-visible:ring-2 focus-visible:ring-white/60"
                    >
                      <ProjectBrowserFrame project={project} compact />
                    </button>

                    <div className="px-3 pt-4 pb-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-semibold tracking-tight text-white">
                            {project.name}
                          </h3>
                          {project.badge ? (
                            <span className="rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-neutral-300">
                              {project.badge}
                            </span>
                          ) : null}
                        </div>
                        <span className="text-xs font-medium text-neutral-400">
                          {project.role}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                        {project.outcome}
                      </p>

                      {project.highlights?.length ? (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.highlights.map((item) => (
                            <span
                              key={item}
                              className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-neutral-300"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      ) : null}

                      <div className="mt-4 flex flex-wrap items-center gap-3 text-neutral-400">
                        {project.tech.map((techKey) => (
                          <span
                            key={techKey}
                            className="inline-flex items-center gap-1.5 text-xs"
                          >
                            <TechLogo tech={techKey} className="size-3.5" />
                            <span>{getTechLabel(techKey)}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-3 pt-2 pb-2">
                    <div className="flex items-center gap-2">
                      {isExternalUrl(project.liveUrl) ? (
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
                      ) : (
                        <GlassButton
                          material="clear"
                          size="sm"
                          tint={0.2}
                          title={project.liveUrl}
                          onClick={() => handlePlaceholderLink(`${project.name} Live URL`, project.liveUrl)}
                          icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
                        >
                          Live
                        </GlassButton>
                      )}

                      {isExternalUrl(project.githubUrl) ? (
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
                      ) : (
                        <GlassButton
                          material="clear"
                          size="sm"
                          tint={0.2}
                          title={project.githubUrl}
                          onClick={() => handlePlaceholderLink(`${project.name} GitHub`, project.githubUrl)}
                          icon={<HugeiconsIcon icon={GithubIcon} />}
                          iconPosition="start"
                        >
                          GitHub
                        </GlassButton>
                      )}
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
            <a href={projectsConfig.seeAllUrl}>{projectsConfig.seeAllLabel}</a>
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
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          id="expanded-project-title"
                          className="text-2xl font-semibold tracking-tight text-white"
                        >
                          {selectedProject.name}
                        </h3>
                        {selectedProject.badge ? (
                          <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-neutral-300">
                            {selectedProject.badge}
                          </span>
                        ) : null}
                      </div>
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

                  {selectedProject.highlights?.length ? (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {selectedProject.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-xs text-neutral-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div className="mt-5 flex flex-wrap items-center gap-3 text-neutral-300">
                    {selectedProject.tech.map((techKey) => (
                      <span
                        key={techKey}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs"
                      >
                        <TechLogo tech={techKey} className="size-3.5" />
                        <span>{getTechLabel(techKey)}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {isExternalUrl(selectedProject.liveUrl) ? (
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
                    ) : (
                      <GlassButton
                        material="tinted"
                        size="md"
                        className="bg-neutral-100 text-neutral-950 hover:bg-white"
                        onClick={() =>
                          handlePlaceholderLink(`${selectedProject.name} Live URL`, selectedProject.liveUrl)
                        }
                        icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />}
                      >
                        Open Live Preview
                      </GlassButton>
                    )}

                    {isExternalUrl(selectedProject.githubUrl) ? (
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
                    ) : (
                      <GlassButton
                        material="clear"
                        size="md"
                        tint={0.22}
                        onClick={() =>
                          handlePlaceholderLink(`${selectedProject.name} GitHub`, selectedProject.githubUrl)
                        }
                        icon={<HugeiconsIcon icon={GithubIcon} />}
                        iconPosition="start"
                      >
                        View Source
                      </GlassButton>
                    )}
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
