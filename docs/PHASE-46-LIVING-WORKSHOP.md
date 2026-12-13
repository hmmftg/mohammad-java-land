# Phase 46 — Living workshop

## Plan
- Enrich the original glass jars with small rising pastel bubbles.
- Add pastel window curtains and local twinkling reflections to the original window illustration.
- Replace repetitive synchronized penguin flipper motion with staggered friendly waving.
- Add paper-like touch feedback to the existing workshop and gallery cards.
- Extend existing fast regressions and maintain the ten current screenshots.

## Implementation
Six bounded glass-bubble decorations are placed inside the existing two jars, and two local twinkles inside the window. All are native SVG, pointer-inert and independent of gameplay. The existing window remains exactly cloneable. Penguin flippers keep their original outer pivots and use staggered local wave timing. Existing ambient pause and OS reduced-motion behavior are preserved. Card press feedback changes paint and shadow, not layout or hit rectangles. No new controls, timers, assets, dependencies, mechanics or routes.

## Verification
Extend existing tests to sample local motion, verify fixed parent matrices, static reduced-motion art, pause/resume, original illustration/control count and exact cloned artwork. Existing screenshot suite checks new details. The fast gate remains 36 browser cases, 20 release checks and ten current captures. CI and manual visual review pending.
