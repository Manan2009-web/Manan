import {
  siExpress,
  siFigma,
  siFlutter,
  siFramer,
  siGithub,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siSocketdotio,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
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
  nodejs: siNodedotjs,
  express: siExpress,
  mongodb: siMongodb,
  postgresql: siPostgresql,
  prisma: siPrisma,
  python: siPython,
  java: { title: 'Java', path: siOpenjdk.path },
  flutter: siFlutter,
  framermotion: { title: 'Framer Motion', path: siFramer.path },
  figma: siFigma,
  github: siGithub,
  vercel: siVercel,
  vite: siVite,
  supabase: siSupabase,
  socketio: siSocketdotio,
}

export function getTechLabel(tech: TechKey): string {
  return ICON_MAP[tech].title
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
