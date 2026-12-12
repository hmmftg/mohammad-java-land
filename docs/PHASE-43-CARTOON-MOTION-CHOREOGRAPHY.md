# Phase 43 — Cartoon motion choreography

## Plan
- Improve animation quality through curved movement and changing orientation, not more switches.
- Use the existing picture-edition rocket card for a non-physical paper-toy demonstration, confined to its own illustration.
- Let the three existing butterflies gently loop and bank around their original fixed placements while their wings retain independent motion.
- Clarify selected picture controls with a dashed paper-sticker outline.
- Extend existing fast regressions and keep the current screenshot suite unchanged.

## Implementation
A local SVG toy uses one artist-authored quadratic motion curve and automatic tangent rotation. It is not aimed at a location or linked to an impact, weapon physics or map outcome. The existing timer and cleanup remove the complete transient SVG. Reduced motion uses a stationary toy. Butterfly animation uses local transforms with a fixed parent and respects the existing ambient pause and OS reduced-motion settings. The selection cue is pointer-inert and does not change hit geometry.

No new controls, state, dependencies, assets, routes or gameplay mechanics. Existing map-related flight and outcomes are unchanged deliberately. Tests sample early, middle and late local motion, validate the curved shape and rotation, reduced-motion fallback and cleanup; existing artwork checks verify stable parent coordinates and motion preferences. Full CI and actual visual review remain pending.
