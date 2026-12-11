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
      period: 'Present', // [PLACEHOLDER] Adjust start year e.g. '2024 – Present'
      location: 'Vadodara, India',
      description:
        'Leading a freelance web and app studio focused on shipping clear, high-craft digital products for founders and businesses.',
    },
    {
      id: 'techinnovate-mobility',
      role: 'Software Engineering Intern',
      organization: 'Techinnovate Mobility',
      period: '[Placeholder: Dates]', // [PLACEHOLDER] Replace with exact internship months/year
      location: 'Vadodara, India',
      description:
        'Contributed to real-world mobility software engineering workflows, shipping production-minded features alongside the core team.',
    },
    {
      id: 'neotech-diploma',
      role: 'Diploma in Computer Engineering',
      organization: 'Neotech Faculty of Diploma Engineering (GTU)',
      period: '[Placeholder: Cohort Years]', // [PLACEHOLDER] Replace with exact cohort years
      location: 'Vadodara, India',
      description:
        'Building a strong foundation in computer engineering fundamentals, software systems, and applied problem solving.',
    },
  ] satisfies ExperienceItem[],
} as const
