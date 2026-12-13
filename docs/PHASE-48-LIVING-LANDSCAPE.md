# Phase 48 — Living landscape

## Plan
- Enrich the original first-edition landscape, without deleting or simplifying artwork.
- Give all 21 trees local painted leaf highlights; preserve their original canopy sways and trunks.
- Animate the two original sails as soft cloth around the mast; keep the original paths, rigging and hull.
- Add three porthole glints, seven brass dock pins and local water ripples around the existing buoy.
- Refine the original header, status panel and press feedback without adding controls or layout shifts.

## Implementation
All changes are additive, scoped to the first illustrated edition, and separate from map actions. The 63 small leaf highlights are fixed-size SVG marks animated by opacity only. Sail motion uses a local group containing the original three paths; the rest of the boat remains unchanged. The original buoy motion and dock artwork remain intact. Existing ambient pause and OS reduced-motion behavior are reused. No new timers, runtime dependencies, assets, controls, routes, gameplay changes or screenshot suites.

## Verification
Extend the existing tagged first-edition smoke test to verify original artwork counts, new detail counts, pointer isolation, local animation sampling, fixed parent coordinates, pause/resume and reduced-motion appearance. Preserve all 36 fast browser tests, 20 release checks and ten current screenshots. CI and actual visual review pending.

Based on main after merged green Phase 47. Phase 46 is green but still open; this PR avoids its production/test files and edits separate documentation sections.
