# Phase 3 — 2D visual and responsive presentation

Baseline: `35989f33f72971b96fd3411322ccc10829b44a2a`. Scope: both drawing-derived pages, no new game mechanics. Phase 2 screenshots remain unchanged.

## Design choices

- Illustrated storybook palette: blue/teal surfaces, warm sand, green regions, deep blue outlines, amber active states. National flags remain unchanged.
- CSS tokens in `public/css/design-tokens.css` are shared; SVG gradients shade existing shapes only. No added scenery, gameplay objects or runtime dependencies.
- The upper action panel is compacted by cropping unused margins and relocating the existing idle marker and character. Region anchors remain unchanged.
- The original ten tools and second drawing's three ship controls are native buttons with the original artwork, Persian accessible names and stable IDs. The original toolbar reflows from ten columns to two rows of five on narrow phones, preserving left-to-right drawing order. This is a responsive presentation exception under the owner's request to implement the Phase 3 plan.
- Both pages use an existing navigation link and temporary status in a shared non-overlay header. No new permanent visible control is added.
- The eight family silhouettes are redrawn as friendly 2D figures; their count and behavior remain unchanged. No identity assumptions are added.
- Focus indicators, busy feedback, and outline/dash states complement color. Motion preferences are respected. Existing action outcomes and selection rules are unchanged.
- Audio is intentionally not added: a mute control was not separately approved. Persian system-font fallbacks remain in place until an appropriately licensed local font is obtained.

## Verification

Run `npm run verify`. The expanded Playwright suite checks native control target sizes (44 CSS px), non-overlap, focus, viewport overflow, preserved counts, busy feedback and legacy behaviors. Screenshot tests capture both games in `docs/screenshots/phase-3/` on CI; historical Phase 2 images are not overwritten. CI artifacts are evidence, not automatically approved visual baselines.

No local baseline run or performance measurements are claimed: direct GitHub cloning is blocked in the implementation environment. Full browser execution, manual visual comparison, representative mobile profiling and accessibility audit remain PR review gates. The 44px target is for primary tool controls; SVG map markers need separate small-screen review.
