import {
  siExpress,
  siFigma,
  siFirebase,
  siFlutter,
  siFramer,
  siGit,
  siGithub,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siReact,
  siRender,
  siSocketdotio,
  siStripe,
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
  javascript: siJavascript,
  tailwind: siTailwindcss,
  nodejs: siNodedotjs,
  express: siExpress,
  mongodb: siMongodb,
  postgresql: siPostgresql,
  prisma: siPrisma,
  supabase: siSupabase,
  firebase: siFirebase,
  python: siPython,
  java: { title: 'Java', path: siOpenjdk.path },
  flutter: siFlutter,
  framermotion: { title: 'Framer Motion', path: siFramer.path },
  socketio: siSocketdotio,
  vite: siVite,
  figma: siFigma,
  git: siGit,
  github: siGithub,
  vercel: siVercel,
  render: siRender,
  postman: siPostman,
  stripe: siStripe,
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
