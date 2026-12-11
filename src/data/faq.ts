export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const faqConfig = {
  eyebrow: 'FAQ',
  heading: 'Straight answers before we start.',
  items: [
    {
      id: 'price',
      question: 'How is pricing structured?',
      answer:
        '[Placeholder] Projects are quoted as a fixed milestone fee based on scope rather than hourly surprises. Final numbers are locked after a quick discovery call and written scope.',
    },
    {
      id: 'timeline',
      question: 'How long does a typical project take?',
      answer:
        '[Placeholder] Focused landing pages usually ship in about a week, brand websites in 1–2 weeks, and custom web or mobile apps in 3–6 weeks depending on features.',
    },
    {
      id: 'process',
      question: 'What does your build process look like?',
      answer:
        'We align on goals and scope first, move into interactive design or prototype review, build in weekly check-in milestones, and wrap with QA and Vercel deployment.',
    },
    {
      id: 'payments',
      question: 'How do payments work?',
      answer:
        '[Placeholder] Typically split into milestones (for example, 40% kickoff, 30% mid-build review, and 30% on final handoff and launch).',
    },
    {
      id: 'revisions',
      question: 'How are revisions handled?',
      answer:
        'Each milestone includes focused revision rounds on layout, copy, and interactions so nothing drifts late in the build and launch stays on schedule.',
    },
  ] satisfies FaqItem[],
} as const
