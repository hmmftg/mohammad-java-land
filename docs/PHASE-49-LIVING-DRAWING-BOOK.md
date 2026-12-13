# Phase 49 — Living drawing-book entrance

## Plan
- Enrich the original notebook emblem with page stitching and small pastel sparkles.
- Give the three original gallery cards individual chapter stamps based on their existing meadow, water and penguin-snow artwork.
- Animate the inner stamp artwork on focus, touch and pointer interaction; keep the original previews and link geometry fixed.
- Preserve the no-JavaScript entrance, all seven links, Persian labels and existing preview/ribbon/selection details.
- Reuse the current gallery regressions and screenshots.

## Implementation
The canonical collection page adds three small inline SVG stamps in the existing number row and decorative details inside the original emblem. The root entry is regenerated using the existing renderEntrance transformation. All original SVG cover files remain byte-for-byte unchanged. CSS-only, bounded animations run briefly on entrance or existing card interactions; reduced motion uses static decorations. No new scripts, timers, assets, dependencies, links, game controls, routes or settings.

## Verification
Extend existing no-JavaScript tests at all four widths for original link/preview counts, stamp isolation, and separation from number/title. Extend the existing tagged vector cover test for local focus animation, unchanged stamp bounds and reduced motion. Current screenshot and fast browser test counts unchanged. Actual browser review and CI pending.

Based on main after merged green Phase 48. PR #46 is green but still open; the new CSS section is inserted separately before Phase 38 rather than changing the trailing gallery rules.
