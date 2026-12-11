export interface ServiceItem {
  id: string
  title: string
  startingPrice: string
  timelineHint: string
  summary: string
}

export const servicesConfig = {
  eyebrow: 'Services',
  heading: 'Clear scope. Built to convert and scale.',
  subheading:
    'Every engagement starts with a clear deliverable list and milestone plan. Placeholder pricing below — edit in src/data/services.ts.',
  items: [
    {
      id: 'website-design',
      title: 'Website Design',
      startingPrice: 'From ₹X', // [PLACEHOLDER] Replace X with starting INR rate
      timelineHint: '1–2 weeks',
      summary:
        'Clean, responsive brand and studio websites engineered for clarity, speed, and mobile usability.',
    },
    {
      id: 'web-app-development',
      title: 'Web App Development',
      startingPrice: 'From ₹X', // [PLACEHOLDER] Replace X with starting INR rate
      timelineHint: '3–6 weeks',
      summary:
        'Full-featured Next.js and TypeScript web applications with clean architecture and dependable deployment.',
    },
    {
      id: 'mobile-app',
      title: 'Mobile App',
      startingPrice: 'From ₹X', // [PLACEHOLDER] Replace X with starting INR rate
      timelineHint: '4–8 weeks',
      summary:
        'Cross-platform Flutter mobile experiences crafted for smooth interactions and everyday reliability.',
    },
    {
      id: 'ui-ux',
      title: 'UI/UX',
      startingPrice: 'From ₹X', // [PLACEHOLDER] Replace X with starting INR rate
      timelineHint: '1–2 weeks',
      summary:
        'Structured Figma product flows, component systems, and visual polish ready for engineering handoff.',
    },
    {
      id: 'landing-page',
      title: 'Landing Page',
      startingPrice: 'From ₹X', // [PLACEHOLDER] Replace X with starting INR rate
      timelineHint: '5–7 days',
      summary:
        'High-clarity single-page launches designed around one core message and direct lead capture.',
    },
  ] satisfies ServiceItem[],
} as const
