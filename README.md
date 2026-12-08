# Adrian Adendrata — Portfolio

Personal portfolio: introduction, career timeline, selected work, skills and contact.

**Stack:** Vite · React 19 · TypeScript · Tailwind CSS v4 · Motion (framer-motion) · self-hosted fonts (Geist, Instrument Serif, JetBrains Mono).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
npm run preview
```

## Edit content

All copy lives in [`src/data/profile.ts`](src/data/profile.ts) — experience, case studies, skills, talks, certifications, links. Components only render it.
The downloadable resume is `public/Adrian_Adendrata_Resume.pdf`.

## Structure

- `src/components/Hero.tsx` — headline word-reveal, cursor spotlight
- `src/components/About.tsx` — summary, principles, count-up stats
- `src/components/Experience.tsx` — scroll-linked timeline
- `src/components/Work.tsx` — bento case studies with hover spotlight + open source list
- `src/components/Skills.tsx` — marquee, skill groups, mentorship/speaking, certifications, education, publication
- `src/components/Contact.tsx` — CTA, copy-email, footer
- `src/index.css` — design tokens (dark/light), utilities

## Accessibility & motion

- Dark/light theme (persisted), visible focus rings, skip link, semantic landmarks
- `prefers-reduced-motion` honoured via `MotionConfig reducedMotion="user"` + CSS fallbacks

## Deploy

Pushed to `main` → GitHub Actions builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`).
Live at https://adrianaden.github.io/
