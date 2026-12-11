import type { TechKey } from './profile'

export interface ProjectItem {
  id: string
  name: string
  domain: string
  role: string
  // [PLACEHOLDER] Keep outcome to one crisp, honest line without invented metrics
  outcome: string
  summary: string
  tech: TechKey[]
  // Replace with your real screenshot path under /public/projects/*.png when ready
  screenshot: string
  liveUrl: string
  githubUrl: string
  isPlaceholderUrl?: boolean
}

export const projectsConfig = {
  eyebrow: 'Selected Work',
  heading: 'Focused builds shipped to solve real problems.',
  subheading:
    'Four core projects across web, mobile, and studio tooling. Replace the placeholder screenshots and links in src/data/projects.ts as you publish updates.',
  seeAllLabel: 'See all projects',
  seeAllUrl: 'https://github.com/manandabgar-placeholder?tab=repositories', // [PLACEHOLDER]
  items: [
    {
      id: 'dwarpal',
      name: 'DwarPal',
      domain: 'dwarpal.app',
      role: 'Product Design & Full-Stack Build',
      outcome:
        '[Placeholder] Gatekeeping and visitor verification flow designed for fast daily check-ins.',
      summary:
        'Built to streamline entry management and verification with a clean, low-friction interface. [Placeholder: Replace this expanded summary with your architecture notes, stack details, and verified outcomes.]',
      tech: ['react', 'nextjs', 'typescript', 'tailwind'],
      screenshot: '/projects/dwarpal-placeholder.svg',
      liveUrl: 'https://dwarpal-placeholder.vercel.app',
      githubUrl: 'https://github.com/manandabgar-placeholder/dwarpal',
      isPlaceholderUrl: true,
    },
    {
      id: 'clipforge',
      name: 'ClipForge',
      domain: 'clipforge.studio',
      role: 'UI Engineering & Frontend Architecture',
      outcome:
        '[Placeholder] Focused short-form video clipping and workspace interface built for speed.',
      summary:
        'Designed around rapid keyboard-first media workflows and crisp timeline controls. [Placeholder: Add your exact feature set, video pipeline details, and real deployment links.]',
      tech: ['react', 'nextjs', 'typescript', 'nodejs'],
      screenshot: '/projects/clipforge-placeholder.svg',
      liveUrl: 'https://clipforge-placeholder.vercel.app',
      githubUrl: 'https://github.com/manandabgar-placeholder/clipforge',
      isPlaceholderUrl: true,
    },
    {
      id: 'aharsetu',
      name: 'AharSetu',
      domain: 'aharsetu.org',
      role: 'Mobile & Platform Development',
      outcome:
        '[Placeholder] Surplus food coordination bridge connecting donors and distribution partners.',
      summary:
        'Created to simplify real-time pickup coordination between food contributors and local volunteers. [Placeholder: Replace with your verified project milestones and screenshots.]',
      tech: ['flutter', 'python', 'nodejs', 'figma'],
      screenshot: '/projects/aharsetu-placeholder.svg',
      liveUrl: 'https://aharsetu-placeholder.vercel.app',
      githubUrl: 'https://github.com/manandabgar-placeholder/aharsetu',
      isPlaceholderUrl: true,
    },
    {
      id: 'dc-quote-calculator',
      name: 'D&C Partners Quote Calculator',
      domain: 'quote.dcpartners.in',
      role: 'Design & Interactive Scoping Tool',
      outcome:
        '[Placeholder] Transparent project scoping calculator built for prospective D&C Partners clients.',
      summary:
        'Interactive scope and timeline estimator helping prospective clients pick deliverables and get an instant ballpark before booking a call. [Placeholder: Connect your real live URL when ready.]',
      tech: ['nextjs', 'typescript', 'tailwind', 'vercel'],
      screenshot: '/projects/quote-placeholder.svg',
      liveUrl: 'https://quote-dcpartners-placeholder.vercel.app',
      githubUrl: 'https://github.com/manandabgar-placeholder/dc-quote-calculator',
      isPlaceholderUrl: true,
    },
  ] satisfies ProjectItem[],
} as const
