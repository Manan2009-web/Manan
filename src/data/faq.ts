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
        'Fixed milestone fees agreed upfront based on scope — no hourly surprises. [Placeholder: Replace with your starting INR range or minimum project fee.]',
    },
    {
      id: 'timeline',
      question: 'How long does a typical project take?',
      answer:
        'Landing pages typically ship in 5–7 days, brand websites in 1–2 weeks, and custom web or mobile apps in 3–6 weeks. [Placeholder: Adjust to your current availability.]',
    },
    {
      id: 'process',
      question: 'What does your build process look like?',
      answer:
        'We align on goals and deliverables first, review UI direction early, ship in weekly preview builds, and finish with QA and Vercel deployment.',
    },
    {
      id: 'payments',
      question: 'How do payments work?',
      answer:
        'Split across clear milestones: [Placeholder: e.g. 40% kickoff deposit, 30% mid-build review, and 30% on final handoff and launch] via UPI or bank transfer.',
    },
    {
      id: 'revisions',
      question: 'How are revisions handled?',
      answer:
        'Each milestone includes focused revision rounds on layout, copy, and interactions so feedback stays tight and launch stays on schedule.',
    },
  ] satisfies FaqItem[],
} as const
