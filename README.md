# FDE Portfolio — "Deep Field"

Awwwards-grade portfolio for a Forward Deployed Engineer. Dark, dimensional,
WebGL-fluid-backed. Built on the Hubble Ultra Deep Field metaphor: every
problem that looks simple contains infinite depth when you look closely.

## Stack

- **Turborepo + pnpm** monorepo (`apps/web`)
- **Next.js 16** (Turbopack) · React 19 · TypeScript strict
- **Tailwind 4** with a full custom token system (`globals.css`)
- **GSAP 3.13** — ScrollTrigger, SplitText, Flip, TextPlugin
- **Three.js + React Three Fiber** — fluid sim, skill constellation, contact globe
- **Lenis** smooth scroll, synced to the GSAP ticker

## Run

```bash
pnpm install
pnpm dev          # turbo → next dev (http://localhost:3000)
pnpm build        # turbo → next build
```

## Things to know

- Press **`** (backtick/tilde) anywhere → interactive terminal. Try `sudo hire me`.
- The fluid background reacts to mouse velocity and scroll speed. Flick the cursor.
- Content lives in `apps/web/src/data/*` — meta, experience, projects, skills, case studies.
  Edit those files; no component changes needed.
- Contact form: set `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (see `.env.example`).
  Without them the form falls back to the visitor's mail client.
- Reduced motion is fully respected: animations disabled, CSS nebula instead of WebGL.
- Replace `apps/web/public/resume.pdf` with a real CV.

See [PROGRESS.md](./PROGRESS.md) for the component-level checklist.
