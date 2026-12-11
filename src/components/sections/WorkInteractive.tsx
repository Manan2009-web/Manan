'use client'

import dynamic from 'next/dynamic'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { ProjectItem } from '@/data/projects'

const LazyWorkProjectModal = dynamic(() => import('./WorkProjectModal'), {
  ssr: false,
})

const WorkInspectContext = createContext<((project: ProjectItem) => void) | null>(null)

export function WorkInteractiveProvider({ children }: { children: ReactNode }) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  return (
    <WorkInspectContext.Provider value={setSelectedProject}>
      {children}
      {selectedProject ? (
        <LazyWorkProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      ) : null}
    </WorkInspectContext.Provider>
  )
}

export function WorkInspectTrigger({
  project,
  className = '',
  ariaLabel,
  children,
}: {
  project: ProjectItem
  className?: string
  ariaLabel: string
  children: ReactNode
}) {
  const openProject = useContext(WorkInspectContext)

  return (
    <button
      type="button"
      onClick={() => openProject?.(project)}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </button>
  )
}
