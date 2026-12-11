# Manan Dabgar — Portfolio & D&C Partners

Personal portfolio for **Manan Dabgar** — Founder of **D&C Partners** (freelance web/app studio) and Computer Engineering student in Vadodara, India.

Built with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lenis smooth scroll, Hugeicons, Simple Icons, and [Liquid Glass UI](https://liquidglass.onemorethink.dev) (`components/liquid-glass/`).

---

## 1. Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a modern browser with WebGL2 enabled.

Production build & lint check:

```bash
npm run build
npm run lint
```

---

## 2. Edit Content (`src/data/*.ts`)

All copy, links, pricing placeholders, and timeline entries live in `src/data/` with zero backend dependencies:

| File | What to edit |
| --- | --- |
| `src/data/site.ts` | Brand mark, SEO title/description, dock nav items, footer line |
| `src/data/profile.ts` | Hero rotating keywords, audience & credibility placeholder, email (`dabgarmanan16@gmail.com`), booking & WhatsApp placeholders, social links, tech marquee items |
| `src/data/projects.ts` | The 4 selected work cards (`DwarPal`, `ClipForge`, `AharSetu`, `D&C Partners Quote Calculator`), domain labels, outcomes, live/GitHub URLs, screenshot paths |
| `src/data/experience.ts` | Timeline entries (`D&C Partners`, `Techinnovate Mobility`, `Neotech Faculty of Diploma Engineering (GTU)`) |
| `src/data/services.ts` | Service cards and `"From ₹X"` starting price placeholders |
| `src/data/faq.ts` | The 5 FAQ accordion items (price, timeline, process, payments, revisions) |

### Replacing project screenshots

Placeholder SVG screenshots live in `public/projects/`:
- `public/projects/dwarpal-placeholder.svg`
- `public/projects/clipforge-placeholder.svg`
- `public/projects/aharsetu-placeholder.svg`
- `public/projects/quote-placeholder.svg`

Drop your real `.png` / `.webp` screenshots into `public/projects/` and update the `screenshot` path in `src/data/projects.ts`.

> **Note:** Do not modify files inside `src/components/liquid-glass/`. Customize glass components via props and Tailwind classes only.

---

## 3. Deploy to Vercel

1. Push this repository to GitHub (or GitLab / Bitbucket).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Click **Deploy** — no environment variables, Firebase config, or backend database required.
