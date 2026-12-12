export const contactBackground = {
  avif: '/bg/purple-haze.avif',
  webp: '/bg/purple-haze.webp',
  fallback: '/bg/purple-haze.png',
  width: 2400,
  height: 1256,
} as const

export const socials = {
  github: 'https://github.com/Manan2009-web',
  x: '',
  linkedin: '',
  instagram: '',
  reddit: '',
} as const

export type SocialKey = keyof typeof socials

export interface ValidatedSocialItem {
  key: SocialKey
  label: string
  ariaLabel: string
  url: string
}

const SOCIAL_ORDER: readonly { key: SocialKey; label: string; ariaLabel: string }[] = [
  { key: 'github', label: 'GitHub', ariaLabel: 'Manan on GitHub' },
  { key: 'x', label: 'X', ariaLabel: 'Manan on X' },
  { key: 'linkedin', label: 'LinkedIn', ariaLabel: 'Manan on LinkedIn' },
  { key: 'instagram', label: 'Instagram', ariaLabel: 'Manan on Instagram' },
  { key: 'reddit', label: 'Reddit', ariaLabel: 'Manan on Reddit' },
]

function isValidSocialUrl(key: SocialKey, value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return false

  if (!trimmed.startsWith('https://') || /javascript:|data:/i.test(trimmed)) {
    console.warn(`[site.ts] Skipping invalid social URL for "${key}": must start with https:// and not contain javascript: or data:`)
    return false
  }

  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'https:') {
      console.warn(`[site.ts] Skipping invalid social URL for "${key}": invalid protocol`)
      return false
    }
    return true
  } catch {
    console.warn(`[site.ts] Skipping invalid social URL for "${key}": malformed URL`)
    return false
  }
}

export const validatedSocials: ValidatedSocialItem[] = SOCIAL_ORDER.flatMap((entry) => {
  const raw = socials[entry.key].trim()
  if (!raw) return []
  if (!isValidSocialUrl(entry.key, raw)) return []
  return [{ ...entry, url: raw }]
})

export type SectionId = 'home' | 'work' | 'experience' | 'services' | 'contact'

export interface NavItem {
  id: SectionId
  label: string
}

export const siteConfig = {
  brandMark: 'manan.',
  brandFull: 'Manan Dabgar',
  title: 'Manan Dabgar',
  description:
    'Portfolio of Manan Dabgar, Founder of D&C Partners and Computer Engineering student in Vadodara, India. Designing and shipping focused websites, web apps, and mobile apps.',
  url: 'https://manandabgar.in', // [PLACEHOLDER] Update with your final Vercel or custom domain
  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],
  footer: {
    personalLine: 'Built with restraint in Vadodara — always open to sharp ideas and honest engineering.',
    copyright: `© ${new Date().getFullYear()} Manan Dabgar · D&C Partners`,
  },
} as const
