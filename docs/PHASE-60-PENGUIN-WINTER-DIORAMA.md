# Phase 60 — Penguin winter diorama and initial layout stability

## Verified baseline
Both PRs 58 and 59 merged; Phase 59 CI run [49092057433](https://github.com/hmmftg/mohammad-java-land/actions/runs/49092057433) passed. Downloaded the 20-screenshot artifact and performance report. All 20 diagnostic combinations completed. Estimated RAF frequency 59.02–60.01 Hz; P95 16.7–16.8 ms, no sampled intervals >33.34 ms. Desktop CLS: first 0.27, third 0.38; mobile/small-mobile 0.00 in this run. Third mobile estimated canvas RGBA allocation 13.11 MiB. These are Chromium viewport/DPR emulation results, not physical-phone FPS or full memory measurements.

## Implementation
- Full-width original penguin display on phone, tablet and desktop. Heights 220–340 CSS px on phone; 300–380 on desktop. Retain all 17 illustrations and original control order.
- Layered snowy mountains, moon, aurora, six detailed snow-covered fir trees, four faceted crystal clusters, 24 drifting snow motes, ice shimmer and eight extra plumage highlights. Existing penguin, scarf, breathing, blinking, head tilt, flipper waves, ice and frost details retained. No added game state, controls, sounds, assets, dependencies, settings or timers.
- Establish existing workshop layout styling on the static root instead of waiting for the renderer's ready attribute. Reserve matching grid row heights while empty, including full-width character cards. This targets one startup layout-shift cause; other shifts and actual CLS must be measured.
- Reuse the existing SVG paint servers, CSS pause and reduced-motion behavior, current screenshot and diagnostic suites.

## Verification
Extend existing tests for diorama layer counts, pointer isolation, local animation sampling, preserved controls, route isolation and reduced motion. A controlled delayed-module test compares reserved and initialized grid dimensions at 390 and 1280 widths. CI and actual updated screenshot review pending. No claim of measured speedup or CLS improvement yet. Taller penguin display intentionally increases vertical scrolling. Next iteration should review measured Phase 60 results and refine remaining layout shift without deleting visual detail.

## CI correction
Run 49093811537 passed all 20 release tests and 40 browser tests, but failed both the penguin height and reserved-row geometry assertions. At 390px, the ordinary-card :is() rule had higher specificity due to its [data-panel] argument, overriding the penguin's intended 273px height with 175.5px (exactly the reported 97.5px reservation mismatch). Exclude the penguin from ordinary-card sizing; use the same height variables for rendered ordinary/portrait cards and empty-grid reservation. Keep the 2px reservation tolerance and the original minimum hero height; add exact responsive hero-height verification and viewport/grid diagnostics. Full browser validation pending on the corrected commit.
