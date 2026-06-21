# AURUM SPACES — Antigravity Build Prompt

Paste this as your first message to Antigravity. Attach `AURUM_SPACES_PRD.html` alongside it — this is the condensed seed; the PRD is the source of truth for anything ambiguous below.

You are building a luxury interior design studio website for **Aurum Spaces**, Mumbai.

**IDENTITY:** Dark luxury, "Obsidian Gallery" — a private art gallery at night. Restraint everywhere except five locked 3D moments, which carry the entire visual impression.

**STACK:** Next.js 14 App Router · Tailwind CSS · GSAP + ScrollTrigger · Three.js · BabylonJS (hero only) · Lenis · Splitting.js · Vanilla Tilt · Magic UI components

**COLORS** (CSS vars, use only these): `--void #05050A` `--surface #0C0C13` `--elevated #14141D` `--border #26263A` `--gold #C9A96E` `--gold-light #E2C48D` `--champagne #F0E6D0` `--ivory #F7F3EE` `--body #D0CCC6` `--mist #9A968F`

**FONTS:** Cormorant Garamond 300–400 (display) · Jost 200–300 (body) · Josefin Sans 300, uppercase, wide tracking (labels)

**PAGE ORDER (14):** Preloader → Nav → Hero → Manifesto → Materialisation → Portfolio → Services → Process → Materials → Metrics → Testimonials → Studio → Press → Contact

---

## 5 Locked 3D Features — build in this priority order

1. **Hero Particle→Drift** (highest priority, build first): gold particles converge into a wireframe room (0–2.5s) → cross-dissolve into a photoreal BabylonJS drift-room using a Sketchfab living-room model (2.5–5s) → camera settles into an indefinite slow idle drift. Mobile: particle phase only, then cross-dissolve to a static graded photo — no live BabylonJS on phones.

2. **Project Zoom-In Portal** (2nd priority — the single biggest "CEO notices this" moment): click a project → surrounding page scales to 92% and fades to 40% opacity → clicked image FLIP-zooms to fullscreen with a subtle depth-of-field blur pulse → project detail content fades up, URL updates via History API. Reduced-motion/mobile: plain 0.3s crossfade, no choreography.

3. **The Room That Materialises**: dedicated pinned-scroll section (~600px of scroll), wireframe → textured walls/furniture → fully lit room across 3 stages. Sketchfab sofa/rug/lamp/table models.

4. **Interactive Material Lab**: 3×3 PBR sphere grid (marble, oak, linen, brass, concrete, onyx, rattan, velvet, leather). Drag = free orbit rotation. Reflections via baked HDRI env-map (Poly Haven). One key light's azimuth tied to cursor X-position across the whole grid.

5. **Two flythrough transitions ONLY** — Hero→Manifesto and Materialisation→Portfolio. Camera flies through a doorway/corridor at exactly these two section boundaries. **Do not** add this transition anywhere else — it's signature punctuation, not a default, and using it on every section will blow the mobile performance budget.

**Polish layer — build last:** 4 floating luxury objects (marble bust, pendant light, armchair, vase) drifting at 0.3× parallax, one per section, Manifesto/Services/Process/Materials only, desktop-only. Cursor spotlight in dark sections. Volumetric light beams in the hero drift-room and Materialisation stage 3. Reflection shaders everywhere are baked-HDRI, never real-time SSR. Depth-based parallax in Manifesto/Process/Testimonials.

---

## MCP usage order

Context7 (fetch Three.js/GSAP/BabylonJS/Next.js docs before writing any section that touches them) → Stitch (scaffold complex layouts: the horizontal-scroll Process section, Services accordion, Contact form) → Magic UI (NumberTicker, Marquee, border-beam) → build the section → Playwright (screenshot `localhost:3000`, list visual issues, check 390px mobile) → fix issues → GitHub (commit) → move to next section.

## Ralf Loop — run after every section

Self-score 1–10 on: visual beauty, 3D performance, load speed, mobile responsiveness, accessibility/reduced-motion compliance, code cleanliness. Fix every flagged issue, re-score, repeat until all six scores ≥8.5 (cap at 5 iterations, then flag for manual review and move on).

## Hard rules

WebP only, no PNG/JPG in production. 1px gold scroll-progress bar at top of viewport. Custom cursor: 10px gold dot → expands to 40px ring on project-image hover. Mobile disables all Three.js except the hero particle phase — CSS fallback everywhere else. Respect `prefers-reduced-motion` globally — both flythroughs and the Zoom-In Portal must collapse to simple crossfades. Target Lighthouse ≥70 mobile, ≥90 desktop.

**Start here:** scaffold `globals.css` with the full design system above, then build section by section in the listed order, Ralf-Looping each one before moving to the next.
