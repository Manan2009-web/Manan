export interface ExperienceItem {
  id: string
  role: string
  organization: string
  period: string
  location: string
  description: string
}

export const experienceConfig = {
  eyebrow: 'Experience',
  heading: 'Where I build and learn.',
  items: [
    {
      id: 'dc-partners',
      role: 'Founder',
      organization: 'D&C Partners',
      period: 'Present',
      location: 'Vadodara, India',
      description:
        'Run a freelance studio building websites, web apps and panels for businesses, alongside my partner Atharva Chitale.',
    },
    {
      id: 'techinnovate-mobility',
      role: 'Internship',
      organization: 'Techinnovate Mobility',
      period: '[Placeholder: add dates]',
      location: 'Vadodara, India',
      description:
        'Worked on a company website and learned professional workflows with industry and faculty mentors. [Placeholder: add dates]',
    },
    {
      id: 'neotech-diploma',
      role: 'Diploma in Computer Engineering',
      organization: 'Neotech Faculty of Diploma Engineering (GTU)',
      period: 'Semester 5',
      location: 'Vadodara, India',
      description:
        'Currently in Semester 5, studying Python, Java and machine learning fundamentals alongside building real products.',
    },
  ] satisfies ExperienceItem[],
} as const
