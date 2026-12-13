# Phase 52 — Immersive workshop

## Visual plan
- A visibly richer toy-box presentation rather than another tiny ornament pass.
- Larger two-column mobile illustrations (156–238 CSS px tall), and larger three-column desktop illustrations (210–255 px). Original control order remains; this intentionally increases vertical scrolling.
- Six paper palettes, layered lighting, larger glossy cards, pronounced depth, and a more prominent penguin and header.
- Three canvas surfaces with 144 independently drifting decorative motes, colored light pools and moving ribbons. No interaction with gameplay, outcomes or controls.

## Rendering
Canvas 2D with cached glow sprites, a shared requestAnimationFrame loop, up to 3x device-pixel ratio and a 1.5 megapixel cap per surface. Resize and intersection observers keep dimensions and visible surfaces current; hidden pages, existing ambient pause and OS reduced motion stop the animation loop. Static paint remains visible in reduced motion. No runtime package, new setting, new control or new external asset. Existing art, clone geometry, navigation, original effects and gameplay remain unchanged.

## Verification
Add one focused fast regression in the existing production-ui test file: verifies surface counts, particle budget, canvas allocation, visible motion, pause and reduced-motion behavior, original card counts, mobile/desktop columns, no overflow and classic route isolation. Existing ten current screenshots capture the new static composition. Add renderer to release required files. CI and actual visual review pending; no claim of measured phone FPS. Based on main after merged green Phase 50; PR 51 is green and open, and its source files are not changed here.
