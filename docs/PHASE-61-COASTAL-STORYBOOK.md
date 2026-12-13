# Phase 61 — Coastal storybook and offscreen rendering

## Verified baseline
PR #60 merged; [CI run 49094620943](https://github.com/hmmftg/mohammad-java-land/actions/runs/49094620943) passed. Downloaded its 20-combination diagnostic report. Desktop workshop CLS 0.04 vs 0.38 in Phase 59; first edition 0.02 vs 0.27. Workshop estimated RAF cadence: mobile 60.01 Hz, small mobile 60.00 Hz, desktop 51.43 Hz, tablet 42.86 Hz. Seven desktop and eleven tablet sampled intervals exceeded 33.34ms. CI Chromium emulation only, not physical-phone GPU FPS.

## Implementation
- Three original sky birds gain layered wing feathers, shaded bodies, eyes, beaks and tails; retain existing wing silhouette and flapping.
- Four original cottages gain roof tile lines, carved doors, individual window accents and light; original curtains, blooms, chimney and silhouettes remain.
- Existing lighthouse gains glass, masonry and light details, harbour gains wood grain, and existing sea gains eighteen decorative foam ribbons behind original foreground scenery.
- Dimensional storybook frame around existing landscape. No change to map coordinates, original controls, rules, timing, navigation or order.
- Pause the 24 winter snowflakes plus aurora, ice ripple and plumage shine when the penguin card is outside the viewport. Resume on return without removing artwork. Existing character motions and global pause/reduced-motion behavior remain intact.
- Extend existing fast scenery, animation, route isolation and screenshot tests. Observe offscreen pause and visible resumption; preserve existing count and animation checks. No new dependencies, settings or controls.

## Acceptance
Green release, fast visual and existing 20-combination diagnostic matrix; all prior artwork retained; pointer-inert new art; local motion without changing stationary placement; no overflow; actual rendering review. New CI results and physical-device performance pending. The initial workshop layout change is verified by Phase 60 CI, not a claim that all layout shifts are eliminated.

## Post-merge CI correction
PR run 49095861893 passed; main push run 49096112135 failed only the accumulated HUD/scenery test, twice at its 15-second deadline under four workers. All 20 release tests and 37 other fast tests passed; Pages deployment was skipped. Split the static HUD/artwork contract from the 15-animation contract. Batch static SVG counts and decorative properties and animation sampling/style queries into browser-side snapshots to reduce protocol round trips. Keep every original count, local matrix, animation-property change, pause/resume and reduced-motion visibility assertion; check decorative groups across all instances. Only the dedicated animation test receives a 30-second budget, not the global timeout. No production code, artwork or workflow filters changed. Fresh CI pending.
