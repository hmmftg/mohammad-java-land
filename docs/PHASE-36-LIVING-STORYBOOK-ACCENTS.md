# Phase 36 — Living storybook accents

- Drawing one: three meadow butterflies with two-sided patterned wings, static bodies and independent staggered wing-fold motion.
- Drawing two: four individually placed glass droplets with soft highlights, layered over the existing water illustration.
- Drawing three: a small cheek-color expression layer and head highlight on the penguin, independent of the existing blink and scarf animations.
- UI: selected region and workshop labels receive non-color emphasis; active special-item labels are underlined; paused ambient controls get a subtle printed texture.

All details use native SVG, existing coordinates, and CSS-only decorative animation. The ambient pause controls freeze these effects, and reduced motion removes their animations while leaving their artwork visible. No new control, asset, gameplay mechanic, geometry, controller timing, or canonical gallery change. The three illustrated editions alone receive the additions.

Verification: existing CI and four responsive tests, local geometry and paint samples, pause/resume, reduced motion, route isolation and six screenshot captures. Manual visual review remains necessary.
