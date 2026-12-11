import type { TechKey } from './profile'

export interface ProjectItem {
  id: string
  slug: string
  name: string
  domain: string
  role: string
  outcome: string
  summary: string
  highlights?: readonly string[]
  badge?: string
  tech: readonly TechKey[]
  // Drop your real screenshot at public/projects/<slug>.png
  screenshot: string
  liveUrl: string
  githubUrl: string
}

export const projectsConfig = {
  eyebrow: 'Selected Work',
  heading: 'Focused builds shipped to solve real problems.',
  subheading:
    'Four core builds across campus operations, media workflows, and studio tooling.',
  seeAllLabel: 'See all projects',
  seeAllUrl: '#work',
  items: [
    {
      id: 'dwarpal',
      slug: 'dwarpal',
      name: 'DwarPal',
      domain: 'dwarpal.app',
      role: 'Founder, product and frontend',
      outcome:
        'Digital campus gatepass and access platform. Students request a pass, it moves through approval, and security scans a signed QR at the gate.',
      summary:
        'Digital campus gatepass and access platform with 8 user roles, signed QR verification at the gate, real-time status updates, and passkey login.',
      highlights: ['8 roles', 'signed QR codes', 'real-time updates', 'passkey login'],
      tech: [
        'react',
        'vite',
        'tailwind',
        'framermotion',
        'nodejs',
        'express',
        'mongodb',
        'socketio',
      ],
      screenshot: '/projects/dwarpal.png',
      liveUrl: '[Placeholder: add DwarPal live URL]',
      githubUrl: 'https://github.com/Manan2009-web/dwarpal-test',
    },
    {
      id: 'clipforge',
      slug: 'clipforge',
      name: 'ClipForge',
      domain: 'clipforge.studio',
      role: 'Product and full-stack',
      outcome:
        'Paste a long YouTube video or live stream and get the best Shorts and Reels clips, with subtitles and AI-written titles.',
      summary:
        'Workflow tool that turns long YouTube videos and livestreams into ready-to-publish Shorts and Reels with generated subtitles and AI titles.',
      badge: 'In development',
      tech: ['react', 'nodejs', 'express', 'supabase'],
      screenshot: '/projects/clipforge.png',
      liveUrl: '[Placeholder]',
      githubUrl: '[Placeholder]',
    },
    {
      id: 'aharsetu',
      slug: 'aharsetu',
      name: 'AharSetu',
      domain: 'aharsetu.org',
      role: 'Frontend and backend',
      outcome:
        'Multi-role canteen ordering ERP with an approval workflow from coordinator to vendor.',
      summary:
        'End-to-end multi-role canteen ordering ERP connecting requesters, coordinators, and vendors with structured approval stages.',
      tech: ['nextjs', 'typescript', 'postgresql', 'prisma'],
      screenshot: '/projects/aharsetu.png',
      liveUrl: '[Placeholder]',
      githubUrl: '[Placeholder]',
    },
    {
      id: 'dc-quote-calculator',
      slug: 'dc-quote-calculator',
      name: 'D&C Partners Quote Calculator',
      domain: 'quote.dcpartners.in',
      role: 'Design and development',
      outcome:
        'Multi-step questionnaire with dynamic pricing, branded PDF quote output and an admin dashboard.',
      summary:
        'Client scoping calculator built for D&C Partners featuring dynamic pricing calculation, branded PDF export, and an admin management dashboard.',
      tech: ['react', 'nodejs'],
      screenshot: '/projects/dc-quote-calculator.png',
      liveUrl: '[Placeholder]',
      githubUrl: '[Placeholder]',
    },
  ] satisfies ProjectItem[],
} as const
