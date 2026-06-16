# PROGRESS — FDE Portfolio "Deep Field"

Living document. Updated per completed component.

## Status: All core sections implemented and building green

### Infrastructure
- [x] Turborepo monorepo (pnpm workspaces, `apps/web`)
- [x] Next.js 16 + React 19 + Tailwind 4 + TypeScript strict
- [x] Design tokens in `globals.css` (full Deep Field palette, type scale, motion vocabulary, z-layers)
- [x] Fonts: Syne (display) / DM Sans (body) / Fragment Mono (data) via `next/font/google`
- [x] GSAP 3.13 (ScrollTrigger, SplitText, Flip, TextPlugin, CustomEase — all free since 3.13)
- [x] Lenis smooth scroll synced to GSAP ticker; shared `scrollState` velocity singleton
- [x] Zustand app store (loader/terminal state)

### Sections
- [x] 00 Loader — counter → ASCII initials → name → bar → role → curtain split
- [x] 01 Hero — char-by-char name entrance, morphing role, HUD readout, glow-on after 2s
- [x] 02 Marquee — infinite ticker, scroll-velocity skew (fabric stretch)
- [x] 03 About — clip-path portrait reveal, 3D tilt, CountUp metrics, pull quote
- [x] 04 Experience — pinned horizontal rail (desktop), vertical stack (mobile), blueprint grid
- [x] 05 Projects — bento grid, GSAP Flip filters, 3D card tilt, case-study modal
- [x] 06 Skills — 3D constellation (glow sprites, starfield, hover edges) + editorial spec sheet with animated gauges
- [x] 07 FDE Showcase — 3 case files, self-drawing SVG deployment flow
- [x] 08 Terminal — backtick easter egg, lazy-loaded, CRT scanlines, full command registry
- [x] 09 Contact — link cards, validated form → Resend API (mailto fallback), wireframe globe

### Signature element
- [x] FluidBackground — ping-pong dye-advection sim at half res, mouse-segment splats,
      scroll-velocity injection, procedural flow field. CSS nebula fallback on
      mobile / coarse pointer / reduced motion.

### Cross-cutting
- [x] Custom cursor (dot + lagging ring, hover/press states, fine pointers only)
- [x] Magnetic elements (nav, CTAs, link cards)
- [x] Reduced-motion gate on every animation
- [x] a11y: skip link, aria-hidden canvases, focus rings, aria-live form/terminal
- [x] Ghost section numerals with scroll parallax, corner brackets, blueprint grids, grain overlay
- [x] Code splitting: all canvases via `next/dynamic`; terminal loads on first `~`

### Remaining / nice-to-have
- [ ] Real resume.pdf (placeholder in `apps/web/public/`)
- [ ] Real photo in About (currently stylized monogram panel)
- [ ] Set `RESEND_API_KEY` for contact form delivery (mailto fallback works without it)
- [ ] OG image (`/og-image.png` 1200×630)
- [ ] Lighthouse audit pass
- [ ] `packages/animations` extraction (presets currently live in `apps/web/src/lib`)
