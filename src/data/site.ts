export type SectionId = 'home' | 'work' | 'experience' | 'services' | 'contact'

export interface NavItem {
  id: SectionId
  label: string
}

export const siteConfig = {
  brandMark: 'manan.',
  brandFull: 'Manan Dabgar',
  title: 'Manan Dabgar — Websites, Web Apps & Mobile Products | D&C Partners',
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
