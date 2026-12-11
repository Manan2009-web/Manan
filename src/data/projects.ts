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
  // Replace with your real screenshot PNG/WebP under /public/projects/ when ready
  screenshot: string
  blurDataURL: string
  liveUrl: string
  githubUrl: string
  isPlaceholderUrl: boolean
}

export const projectsConfig = {
  eyebrow: 'Selected Work',
  heading: 'Focused builds shipped to solve real problems.',
  subheading:
    'Four core projects across web, mobile, and studio tooling. Replace the placeholder screenshots and links in src/data/projects.ts as you publish updates.',
  seeAllLabel: 'See all projects',
  // [PLACEHOLDER] Replace with your GitHub repositories URL
  seeAllUrl: 'https://github.com/manandabgar-placeholder?tab=repositories',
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
      screenshot: '/projects/dwarpal-placeholder.png',
      blurDataURL:
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAKCAYAAAC9vt6cAAABf0lEQVR4AYyRS04CQRCG/34o4kJwiNFEx2QYXbDVna5INNEriPfQtXFpPILGq2iCa8XAFoQDQDCBAabLquYRTVxYyZeu6u6q/rtKFwobJKyvF0jI5wMScrk8BUGBNje3KAx3qViMaW9v3xPH+xRFRdrZCUljZsZoCNYaaC2+hbWW96yPlVJQSkMxAPG+gdbMLB8HB4cLSqUSstmsvzCZTDAYDNHvf6HX63nEd85BKQVNRBCr1xuY02p98qH2BYyxMMzp6QmE8/MzlMtlOEeMmxcgqcGSlzzGsDRtsLycQSazgtXVLCqVC1xeVnB9fYXj4yOfnKYpNH6YyBXS1PkL4gtJMkK1+spU8fz8gvF4DEkW/BfkGxIQOfwN4fHxCQ8PT7i5ucXd3T2ksLz9S4HjxvwHSQSmU/EKJCkI8ojjCLncGsJwGxJH0S73wSJJhix7hNEo4XXsX+cBQFgoaLfbeHt7R6fTRqPRQLPZRK32gW636/tBPC2l1DRJy6rZ1/gGAAD//yw3ZD0AAAAGSURBVAMA9rbqUBtG6iUAAAAASUVORK5CYII=',
      // [PLACEHOLDER] Replace with real live deployment URL
      liveUrl: 'https://dwarpal-placeholder.vercel.app',
      // [PLACEHOLDER] Replace with real GitHub repo URL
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
      screenshot: '/projects/clipforge-placeholder.png',
      blurDataURL:
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAKCAYAAAC9vt6cAAABd0lEQVR4AXSSy27CMBBFr93AggUP8SiUN6GFL+D/F6xYUH6ACpAoUkMIiPIQSTydMQ3qplFOZmxHN9fX0bVanVqtLvV6r9TvDyyu+0adjkvNZoeq1QZTZ6Q2qFJ5oXK5SqXSMxWLZdJaPyGOY4ThjQkfyJwxBkoBRID0xsTcGwDEVQA08aos+r4Pz/uybLcefH+LINjhcNjjeDyg1WpiMBhgOBwilyuwCMuQEQHz+xVR/J8gCFhwj/3+gHQ6xQLEsIMoingLxg6Sx2g0gpCMpSqlrG1xq5TmHnZbWiYEeSlhMplASMZSr9crzufzA3AOMq+Bu3KhUERCpVJFu91B+w+Ok8LtdrNcLhfrgCQDpRT4RjabfdDtdm1YEliC67rIZDIWx3EgF+cPdiCtQi6XRSrlIJ/PI4pCbDafWK/XmE6nGI/HmM3esdtt+XQ8nE7f7MBYtFLiQGGxWPARerbO5x9cV1guV7jbldMxNjT5P+I44uAjFgB+AAAA//8wxfu+AAAABklEQVQDAGgGBunD8TVqAAAAAElFTkSuQmCC',
      // [PLACEHOLDER] Replace with real live deployment URL
      liveUrl: 'https://clipforge-placeholder.vercel.app',
      // [PLACEHOLDER] Replace with real GitHub repo URL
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
      screenshot: '/projects/aharsetu-placeholder.png',
      blurDataURL:
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAKCAYAAAC9vt6cAAABa0lEQVR4AVyRTW7CQAyFnycgUlB/IIG0SIiWDaxLL1BxhkocCNrj0NPAgi6AHaU7hCgoiWs7EFWM8mU89oz9ZLtqNeQgqHMYNrhev+dG44GjqGm7nsMwklgkdxpCnWu10KhWA767q7HDaTFnhud5UJxzKBaL8H0fpVLJbPUTEQACUYZjeXmm1Wqh33/B83Mf19e3KBQKOB4PRpLE0HuaGP+WA1gCsMvr9Tem05kRx7H5zg+azaY9IyJTQ3ShQKNpmuBw2Au/VtXznEnVWKfT0c0gIiuqB6c/VZEBpCkLqaGSK5UKgiDAbDaTvYZyuWxJiS4UqGTfv0K73c6J4wRJksA5OuEssfpwWtLEzErTFIPBK4bDt5woirDb7bDZ/OTs93uRz7kKSaByWTIzJpNPjEbvxnj8gcVigV6vh8fHJ6Pb7eLm5lYqsiEDhBNLvswRS+cVbabKTGR0OpXlconVaoX5/Avb7TavTkT4AwAA//+AcWRvAAAABklEQVQDAALFxq9Qxjn/AAAAAElFTkSuQmCC',
      // [PLACEHOLDER] Replace with real live deployment URL
      liveUrl: 'https://aharsetu-placeholder.vercel.app',
      // [PLACEHOLDER] Replace with real GitHub repo URL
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
      screenshot: '/projects/quote-placeholder.png',
      blurDataURL:
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAKCAYAAAC9vt6cAAABmklEQVR4AVzQQU/CMBQH8P/K1jHWscEGghhxikdNjAe+BB70Cjf5IJz0o6hXjfFrSPAECXDjgHgRDghYXytgYpNfXru1r6+PZTKhVIIgK4MgI30/kOm04kvP86UQaeJJ1xWaEB7992lfRp9jWA/XdaEIIWCaJhIJU0fLMlGtVtFo1FGv1yk2dGSMQZNS6hSFQhGFwq4WhhFsOwmbcO7g9PQEtVoNFxc1XF1d4vb2BuXyPgzDACNQYzx+x3g80ebzBThPrnGkUi5KpRLZQy6Xg7rUsjglYGBqoagk/22SM2bA8zwiiIfFYkHPS8CyLGx7wDmHbf8JgvQ2XzLpIIoihGGIbDZLlXEkqEfrHqh9khqYolIdLZ/P4fz8jG76wmq1VBuIQSX/Ugfpg15vKxiNRtjo9Xp4fn7BcrnUptNPNJvXpKm1Wi11XtM9cBwHxeIOKpUYR0cx8vkIx8cVxHGZul3GZPKBg4OY1oc6gl4+GAypum+aUZ7ZbIZ+f4BO5410MBwO0W6/otvt0XyAx8cn3N3drz3oqBqvnvIDAAD//waTL9cAAAAGSURBVAMAFY2Rx1USqFgAAAAASUVORK5CYII=',
      // [PLACEHOLDER] Replace with real live deployment URL
      liveUrl: 'https://quote-dcpartners-placeholder.vercel.app',
      // [PLACEHOLDER] Replace with real GitHub repo URL
      githubUrl: 'https://github.com/manandabgar-placeholder/dc-quote-calculator',
      isPlaceholderUrl: true,
    },
  ] satisfies ProjectItem[],
} as const
