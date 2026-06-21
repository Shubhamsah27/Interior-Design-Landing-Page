# Aurum Spaces — Round 3 Bug Report

Paste this to Antigravity as-is. Reviewed via a fresh 37-second screen recording, frame-by-frame.

---

**Progress confirmed first — don't relitigate these:**

Scroll now works. The page moves cleanly through all 14 sections — Manifesto, Materialisation, Portfolio, Services, Process, Materials, Metrics, Testimonials, Studio, Press, Contact all render with real content (Services accordion, Process horizontal-scroll, Portfolio grid, Press marquee, working contact form). The hero particles no longer collapse into broken stray lines either. Both of the previous round's blocking bugs are resolved. This round is about what's still missing or wrong underneath that working scroll.

---

**Bug 1 (highest priority): Hero Particle→Drift never runs its choreography**

The particle field renders as a static, evenly-scattered starfield and just sits there — across several seconds on screen, the dots never cluster, never converge into a wireframe room silhouette, and never cross-dissolve into the BabylonJS photoreal drift-room. No model, no lighting, no camera drift, ever. This is PRD §07 Choice A, the single highest-priority locked feature, and right now it's a decorative background, not the spec'd animation.

Diagnose:
1. Is the convergence timeline (GSAP/Three.js) actually starting on mount, or is it stuck at frame 0? Add a console log at timeline start and at each keyframe, report which fire.
2. Is the BabylonJS canvas mounting at all? Report any init error verbatim.
3. Confirm this isn't the mobile fallback logic firing on desktop by mistake (a viewport-width check that's misfiring would explain a permanently static particle field).

**Bug 2: The Room That Materialises renders nothing**

The pinned-scroll Materialisation section's stage label updates correctly through all three stages (Process → Reality/Lit Space), but the bordered content box itself stays empty the entire time — a faint wireframe grid outline at first, then it just goes solid black. No walls, no furniture, no lighting, no model, at any stage.

Diagnose:
1. Is the 3D canvas actually sized (check for 0 height/width, since a flex/grid parent collapsing would explain a visible-but-empty box)?
2. Is the model fetch resolving — check Network tab for the Sketchfab sofa/rug/lamp/table requests, report status codes.
3. Is the camera pointed at the scene content, or is the scene rendering off-frame?

**Bug 3: Material Lab doesn't match the locked spec**

The PRD locks this as a 3×3 grid of individual PBR spheres, drag-to-orbit on each, reflections via baked HDRI, one shared key light whose azimuth follows cursor X across the whole grid. What's built instead is a single large preview sphere on the right with a vertical list of 9 material name cards on the left — clicking a card presumably swaps the one sphere's material. The cursor-tied light azimuth does appear to work on that single sphere. But this is a different interaction model than what was specified, not a styling variation of it.

Rebuild as the 3×3 grid per the original spec, or confirm explicitly if this list+single-sphere pattern was an intentional, approved change — don't let it stand by default.

**Bug 4: Both locked flythrough transitions are missing**

Neither the Hero→Manifesto nor the Materialisation→Portfolio boundary does the camera-flythrough-through-a-doorway effect from PRD §locked-feature-5. Both are plain stacked-section scrolls. Confirm whether `prefers-reduced-motion` is somehow evaluating true on this desktop browser (which would explain both effects collapsing to the crossfade fallback simultaneously), or whether the flythrough logic was never wired in.

**Bug 5 (minor): Preloader counts past 100%**

The loading percentage briefly reads "LOADING 101%" right before the preloader fades out. Off-by-one in the progress calculation.

**Bug 6 (content/identity risk — fix before this goes anywhere near production)**

Two places use a real, identifiable public figure's actual name:
1. The testimonials section attributes a fabricated quote to "Karan Johar" with the title "Media Studio Executive." Replace with a fictional name — same treatment as "Ananya Sen" used correctly for the Principal bio elsewhere.
2. The contact form's placeholder text reads "e.g. Anant Ambani" for the name field and "e.g. anant@reliance.com" for email. Replace both with a generic fictional example (e.g. "e.g. Rohan Mehta" / "e.g. rohan@email.com").

---

**Not yet verified — test and screenshot these specifically before the next round:**
1. Material Lab drag-to-orbit — does dragging an individual sphere actually rotate it freely, or does nothing happen on drag?
2. Portfolio Zoom-In Portal — click a project card and confirm the scale-down/fade/FLIP-zoom choreography actually fires, not just a plain navigation.
3. Mobile view at 390px — confirm the hero's mobile fallback (static graded photo, no live BabylonJS) actually triggers, and that Three.js is disabled everywhere else as spec'd.

Report findings for all three with actual screenshots, not a summary.
