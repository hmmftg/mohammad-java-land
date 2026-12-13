# Phase 47 — Living maritime storybook

## Plan
- Give the existing ship cabin seven colorful curtains with gentle illumination.
- Bring the three existing seabirds to life with independent wing motion.
- Animate the eight existing family figures with staggered idle waves; preserve original walking animations and geometry.
- Distinguish the existing water, soil and shrine cards using blue, green and gold pastel paint, preserving focus and active feedback.
- Reuse the two existing fast maritime tests; no new test cases, settings or screenshots.

## Implementation
All SVG additions are local, pointer-inert and reversible; no map behavior, game outcomes, timings, controls, assets, dependencies or routes change. The existing ambient pause and OS reduced-motion behavior are preserved. Idle waves are deliberately disabled whenever the game is active or the family is walking. Original bird drift remains independent of the inner wing animation. Current gallery and screenshot generation remain unchanged.

## Verification
Existing tests check original control and artwork counts, unique color treatments, local animation sampling and fixed parent placement, pause/resume, static reduced-motion appearance and existing interaction cleanup. CI and screenshot review remain pending. Phase 46 passed CI but was still open at implementation; this independent branch is based directly on main and avoids modifying the files changed by Phase 46 except for separate documentation sections.
