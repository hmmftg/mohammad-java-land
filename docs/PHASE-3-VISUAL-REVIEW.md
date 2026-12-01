# Phase 3 visual review

Baseline: [35989f3](https://github.com/hmmftg/mohammad-java-land/commit/35989f33f72971b96fd3411322ccc10829b44a2a)

| Drawing | Baseline desktop | Baseline phone |
|---|---|---|
| Original | [Idle](screenshots/phase-2/desktop-idle.png) | [Idle](screenshots/phase-2/mobile-portrait-idle.png) |
| Second | [Idle](screenshots/new-version/desktop-idle.png) | [Idle](screenshots/new-version/mobile-portrait-idle.png) |

Run `npm run test:screenshots` to capture the new browser images under `docs/screenshots/phase-3/original/` and `docs/screenshots/phase-3/second-drawing/`. The GitHub Actions browser-validation artifact includes these files. Compare actual screenshots at desktop, tablet, portrait and landscape sizes before approving the PR; do not treat unreviewed output as an approved golden image.

Review gates: no missing original objects, readable controls and Persian text, preserved map geometry and flags, no unintended overlaps, correct animation cleanup, reduced-motion behavior, and measured mobile performance. No independent browser results or measured performance numbers are asserted here.
