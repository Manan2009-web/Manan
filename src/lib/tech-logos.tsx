import {
  siFigma,
  siFlutter,
  siGithub,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
} from 'simple-icons'
import type { TechKey } from '@/data/profile'

interface SimpleIconShape {
  title: string
  path: string
}

const ICON_MAP: Record<TechKey, SimpleIconShape> = {
  react: siReact,
  nextjs: siNextdotjs,
  typescript: siTypescript,
  tailwind: siTailwindcss,
  python: siPython,
  java: { title: 'Java', path: siOpenjdk.path },
  flutter: siFlutter,
  nodejs: siNodedotjs,
  figma: siFigma,
  github: siGithub,
  vercel: siVercel,
}

export function TechLogo({
  tech,
  className = 'size-4',
}: {
  tech: TechKey
  className?: string
}) {
  const icon = ICON_MAP[tech]
  return (
    <svg
      role="img"
      aria-label={icon.title}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  )
}
