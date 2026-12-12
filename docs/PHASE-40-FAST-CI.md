# Phase 40 — Fast validation

## Measured baseline
PR #39 run 49000066327: 211 browser tests in 4.2 minutes (252 seconds), 29 screenshot tests in 54.6 seconds, and 20 release checks. Approximately 307 seconds of test execution alone. Both PR and main previously ran the entire suite.

## New policy
- Every PR and main push: all release tests plus 36 tagged browser regression tests. Existing navigation coverage still checks all seven playable routes at 320, 390, 768 and 1280 px; focused artwork and interactions use representative mobile checks instead of repeating every historical phase.
- Visual PRs (changes under public/, the current screenshot test, or validation workflow): capture ten current mobile and desktop views in the same Playwright invocation. Manual dispatch of the Pages workflow also captures current views. Main pushes do not repeat screenshots.
- Separate Full game regression workflow: all original browser tests and screenshots plus the current screenshot suite, weekly Monday 03:23 UTC and on demand. No deployment in that workflow.
- Retain the original Pages release/deploy verification and required Browser validation job. Only obsolete PR validation jobs are canceled.
- Cache Chromium by OS, architecture and exact lockfile hash. Still install OS dependencies each run; cache hits do not guarantee apt is unnecessary.
- Four workers for the fast gate, two for full regression by default; manual full workflow supports 2/4 comparisons. No timings, retries or assertions changed. Failure diagnostics retained; visual artifacts uploaded only when generated.

## Commands
| Command | Scope |
|---|---|
| npm run verify:fast | Release and tagged browser tests |
| npm run verify:fast:visual | Fast checks and current screenshots |
| npm run test:screenshots:latest | Only current views |
| npm run verify:full | Complete suite; original npm run verify remains equivalent |

This is a deliberate reduction in per-PR regression breadth, not removal of tests. New failures in untagged historical cases may be found only during full regression. Use the full workflow before sensitive gameplay changes and when broad visual changes warrant it.

The estimated fast gate target is under one minute of test execution; actual duration and worker reliability must be measured by CI. Compare like-for-like test steps, not installation or deployment. Do not claim a speedup until the first successful run.
