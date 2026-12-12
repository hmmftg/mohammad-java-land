# Phase 45 — First game cartoon flight

## Plan
- Correct the actual first drawing's new edition, public/illustrated/first/, rather than the separate sea-picture route.
- Replace straight decorative translation with a hand-drawn SVG curve and independent orientation of directional artwork.
- Keep the existing source/endpoint, selection, original artwork, duration, reduced-motion behavior and cleanup. No physical simulation or new game rules.
- Enhance the existing selected tool card's paper outline and keyboard focus.
- Extend existing fast tests without increasing the number of cases.

## Implementation
The existing frame loop now samples a purely illustrative quadratic curve instead of straight interpolation. The centered native art rotates independently of the placement group; both rocket drawings and other directional illustrations use the same presentation rule. Flags and rotor-based motifs remain upright. The existing trail samples the same curve. Reduced motion skips intermediate frames and retains the original upright artwork. Reset, replay and lifecycle cleanup retain the original behavior and reset the art transform. No extra timers, controls, settings, dependencies or routes.

## Verification
Existing tagged tests sample both rocket illustrations at an intermediate point, verify curved motion and changed orientation, preserve exact artwork parity, and verify reset/cleanup. Existing reduced-motion tests check all ten original tools. Fast test count remains 36, release tests 20, current screenshots 10. CI and manual visual review pending.

Phase 44 was green but not yet merged when this independent PR was prepared; this branch is based directly on main and does not depend on Phase 44.
