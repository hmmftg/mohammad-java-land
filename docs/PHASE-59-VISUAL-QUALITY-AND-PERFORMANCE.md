# Phase 59 — Visual quality and performance

## Actual baseline visual review
Phase 58 CI run [49091419566](https://github.com/hmmftg/mohammad-java-land/actions/runs/49091419566), exact head 504e0624bd5bf19149a51ae7d0c5a3626467e4fd, completed successfully. Downloaded and inspected all ten PNGs from current-visual-review. The rendered sizes were:

| Route | Desktop | Mobile |
|---|---|---|
| First | 1280×935 | 390×1533 |
| Gallery | 1280×1033 | 390×1895 |
| Sea picture | 1280×1002 | 390×844 |
| Second | 1280×1590 | 390×873 |
| Third | 1280×2132 | 390×2477 |

The gallery full-width covers, chapter coloring, detailed characters and large workshop cards are present. Tall mobile pages are an intended trade-off for larger illustrations; the first landscape is below a long toolbar, and the workshop extends beyond the first viewport. No clipping or overflow is evident in the reviewed montage, but screenshot inspection is not proof of all states. Screenshots are reduced-motion static captures, not evidence of smooth animation or physical-device performance. The source picture has a visibly different, richly painted illustration style; keep it intact.

## Changes
- Maintain the existing screenshot suite, now 20 full-page PNGs at 320, 390, 768 and 1280 CSS pixels (five routes each).
- Add four @quality cases to the existing performance test file, one serial diagnostic case per viewport, covering five routes each. Measure RAF cadence, load/LCP/CLS, long tasks, real input round trip, JS heap, DOM/SVG size and estimated canvas backing allocation. Preserve all old tests. Verify readiness, no overflow, no script/network failures, bounded workshop canvas allocation and benign interaction/cleanup.
- Run the diagnostic matrix separately with one worker on visual PRs and workflow_dispatch. Publish raw JSON and a Markdown table in Actions summary and visual-performance-review artifact. Report partial completed measurements on failure.
- Optimize the workshop's transparent radial gradient fill bounding box without changing its gradient or particle appearance. Resize every backing canvas, including offscreen static surfaces. Keep live paint restricted to intersecting surfaces. Preserve 144 particles, existing resolution cap and all existing animation/accessibility behavior. Extend existing lifecycle test for offscreen reduced-motion paint.
- Keep the 1.5 MB release ceiling and all original artwork, no new dependencies or settings.

## Verification and interpretation
CI timing is diagnostic. RAF cadence is not actual GPU-presented FPS. Playwright input round trip is not INP. Heap and backing-store estimate are not full device RAM. Real-device tests are still required; no physical phone was available. The first run of the new matrix is pending. Local checkout was blocked by unavailable GitHub DNS. Reproduce in a normal checkout: npm ci; npx playwright install chromium; npm run test:quality; npm run report:quality. Run on a comparable runner before using timing budgets. Physical Android/iOS profiling should record browser version, refresh rate, thermal state, battery mode and trace; compare against the same commit.

## Branch sequencing
GitHub reported Phase 58 green but open and main still at Phase 57 when Phase 59 was prepared, despite the owner's merge confirmation. This branch is based on the exact green Phase 58 head and targets main. Merge Phase 58 first; no automatic merge was performed.
