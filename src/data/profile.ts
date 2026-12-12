export type TechKey =
  | 'react'
  | 'nextjs'
  | 'typescript'
  | 'javascript'
  | 'tailwind'
  | 'nodejs'
  | 'express'
  | 'mongodb'
  | 'postgresql'
  | 'prisma'
  | 'supabase'
  | 'firebase'
  | 'python'
  | 'java'
  | 'flutter'
  | 'framermotion'
  | 'socketio'
  | 'vite'
  | 'figma'
  | 'git'
  | 'github'
  | 'vercel'
  | 'render'
  | 'postman'
  | 'stripe'

export interface TechItem {
  key: TechKey
  name: string
}

export interface SocialLink {
  label: string
  href: string
  handle: string
  isPlaceholder?: boolean
}

export const profileConfig = {
  name: 'Manan Dabgar',
  role: 'Founder, D&C Partners',
  educationBadge: 'Computer Engineering Student',
  location: 'Vadodara, India',
  headlinePrefix: 'I Build',
  rotatingKeywords: [
    'Web Apps',
    'Websites',
    'Mobile Apps',
    'Landing Pages',
    'Dashboards',
    'Admin Panels',
    'SaaS Products',
  ] as const,
  headlineSuffix: '',
  audienceLine:
    'Founder of D&C Partners, a freelance web and app studio. I lead frontend and product, from first idea to a live product.',
  credibilityLine: 'Built and launched DwarPal, a campus access platform with 8 user roles.',
  aboutLine:
    'Computer Engineering student (GTU, Semester 5) who ships real products. Fast, clean, and built to last.',
  primaryCtaLabel: 'Start a Project',
  secondaryCtaLabel: 'View Work',
  contact: {
    heading: "Have an idea worth building? Let's talk.",
    subline:
      'Share your scope, timeline, or rough notes. I reply within 24 hours with a clear plan and honest estimate.',
    email: 'dabgarmanan16@gmail.com',
    phone: '9328563802',
    // [PLACEHOLDER] Replace with your real Cal.com / Calendly link
    bookingUrl: 'https://cal.com/manandabgar-placeholder',
    bookingLabel: 'Book a 15-min Intro Call (Placeholder)',
    // [PLACEHOLDER] Replace 910000000000 with your WhatsApp business number
    whatsappUrl:
      'https://wa.me/919328563802?text=Hi%20Manan%2C%20I%27d%20like%20to%20discuss%20a%20project.',
    whatsappLabel: 'WhatsApp Studio (Placeholder)',
  },
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Manan2009-web',
      handle: 'github.com/Manan2009-web',
      isPlaceholder: false,
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/manandabgar-placeholder', // [PLACEHOLDER]
      handle: 'linkedin.com/in/manandabgar',
      isPlaceholder: true,
    },
    {
      label: 'X / Twitter',
      href: 'https://x.com/manandabgar_placeholder', // [PLACEHOLDER]
      handle: '@manandabgar',
      isPlaceholder: true,
    },
  ] satisfies SocialLink[],
  techStack: [
    { key: 'react', name: 'React' },
    { key: 'nextjs', name: 'Next.js' },
    { key: 'typescript', name: 'TypeScript' },
    { key: 'javascript', name: 'JavaScript' },
    { key: 'tailwind', name: 'Tailwind CSS' },
    { key: 'nodejs', name: 'Node.js' },
    { key: 'express', name: 'Express' },
    { key: 'mongodb', name: 'MongoDB' },
    { key: 'postgresql', name: 'PostgreSQL' },
    { key: 'prisma', name: 'Prisma' },
    { key: 'supabase', name: 'Supabase' },
    { key: 'firebase', name: 'Firebase' },
    { key: 'python', name: 'Python' },
    { key: 'java', name: 'Java' },
    { key: 'flutter', name: 'Flutter' },
    { key: 'framermotion', name: 'Framer Motion' },
    { key: 'socketio', name: 'Socket.io' },
    { key: 'vite', name: 'Vite' },
    { key: 'figma', name: 'Figma' },
    { key: 'git', name: 'Git' },
    { key: 'github', name: 'GitHub' },
    { key: 'vercel', name: 'Vercel' },
    { key: 'render', name: 'Render' },
    { key: 'postman', name: 'Postman' },
    { key: 'stripe', name: 'Stripe' },
  ] satisfies TechItem[],
} as const
