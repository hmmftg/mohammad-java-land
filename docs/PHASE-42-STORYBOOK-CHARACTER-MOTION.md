# Phase 42 — Storybook character motion

## Plan
1. Make existing scenery feel like a colorful storybook: two tiny decorated windows per cottage.
2. Refine the original ship with pastel curved smoke highlights and gently drifting water reflections.
3. Give the penguin an independent curious head tilt; preserve its original face, blink, scarf, body and flipper pivots.
4. Add subtle drawing-specific paper edge shadows to existing panels.
5. Extend the existing tagged artwork tests and current screenshot suite without new cases.

## Implementation
Four cottage detail groups (eight window curtains and flower boxes), four smoke highlights, four wake ribbons and one local penguin head group. The head rocks ±5 degrees over 7.2 seconds with neutral resting intervals. All are native SVG, pointer-inert, independent of actions and disabled by reduced motion. The existing ambient control remains unchanged. No new settings, routes, dependencies, assets, controllers, gameplay timings, or gallery generation changes.

## Verification
Existing artwork tests sample local transforms/opacity while verifying stationary parent coordinates, pause/resume, reduced motion, route isolation and unchanged original workshop selection. Current desktop/mobile screenshots verify presence. Fast test and screenshot counts remain unchanged. Actual visual placement and CI still need review.
