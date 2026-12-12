# Phase 41 — Living picture book

## Plan
1. Give the under-enhanced picture edition the same visual warmth as the vector notebooks.
2. Add small, locally animated reflections at the existing water/soil and ship art, preserving the original image and touch geometry.
3. Improve the existing family-only heart effect and the Persian feedback surface; no new settings, rewards, mechanics or sound.
4. Verify with the existing tagged picture-edition tests and the current screenshot suite, without expanding the fast gate.

## Implementation
Four native SVG glints and three wave highlights in a pointer-inert overlay below the hit layer, above the original image. Inner opacity/transform animations are gentle and static with reduced motion. The existing two family hearts receive coral/gold colors and a short soft float. Feedback uses a lavender paper treatment and green active state. No changes to the original board image, buttons, placement, action controller, durations, routes or dependencies. The ambient layer is separate from the transient effect container and persists across cleanup.

## Verification
Extend existing responsive geometry/keyboard/reduced-motion tests and the current desktop/mobile screenshot suite. The 36 fast tests and 10 current screenshots remain unchanged in count. The planned visual placements use existing normalized hit rectangles; manual screenshot review is still required. CI validation pending.
