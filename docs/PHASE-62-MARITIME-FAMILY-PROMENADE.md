# Phase 62 — Maritime family promenade

## Baseline
The Phase 61 test correction (PR #62) is merged. Fix CI 49097717130 and main CI 49103346046 succeeded. No change to release budget or fast-test filtering.

## Implementation
- Fixed painted seaside backdrop within existing lower illustration, with distant hills, water, textured paving and wooden rail. Before existing shore, ship and family artwork.
- Seven flower planters (21 layered blossoms), four lanterns, twelve reflected-water highlights. Local flower breeze, lantern glow and water sheen; no new interactive objects.
- All eight family members gain distinct embroidery and hair accents on original local character groups. Retain all original eyes, hair, clothing, shoes, walking and waving, and previous detailed paint.
- Six shared gradient definitions. No new assets, dependencies, game logic, controls or settings. Preserve figure coordinates, scales, street and map.
- Extend current maritime fast tests with batched counts, decorative isolation, paint reference integrity, unchanged positions and reduced-motion checks. Sample three new ambient motions and batch pause/resume checks; only existing dedicated maritime animation case receives 30s. Existing 20-screenshot and performance matrix remain in place.

## Acceptance
Green release, fast visual and existing 20-combination diagnostic runs; no missing SVG paint references, no altered character placement, no horizontal overflow, no extra interactive controls, visible decorative layers in screenshots. Actual updated screenshot review and physical-phone performance remain pending. Next proposed phase: more expressive workshop human displays with larger painted environments and carefully measured rendering work.

## CI runner correction
Run 49103805952 failed before browser validation because the runner's preconfigured Microsoft Ubuntu 24.04 prod APT repository returned HTTP 403 while Playwright installed its system dependencies. The Ubuntu repositories were accessible. Both normal and full regression workflows now run the shared scripts/prepare-ci-apt.py helper before the unchanged Playwright install command. Only the exact unused Microsoft prod source is disabled, including traditional list entries and Deb822 sources; unrelated URIs, signing settings, Chromium dependencies, test commands, cache and deployment gates remain unchanged. The change is limited to ephemeral CI runners. Local temporary-directory fixtures passed for list entries, dedicated and mixed Deb822 stanzas, unrelated repositories, signature settings and idempotent re-execution. Actual GitHub runner installation and full browser validation pending.

## SVG boundary correction
Run 49104193364 installed Chromium successfully and passed all 20 release tests and 42 browser tests. The 390px maritime test failed at line 37 on both attempts: expected Y >= 286, received 276.1022033691406. SVG quadratic shorthand T reflected previous control points, causing the distant hill outline to overshoot the decorative band. Replace shorthand with explicit quadratic controls in both hill silhouettes and the water horizon, keeping all endpoints, decorative objects and existing animations. Local Chromium reproduced the exact failing Y coordinate using the original paths; the corrected paths plus backdrop rectangle have bounds [286,387] at widths 320, 390, 768 and 1280. This was an isolated SVG geometry test, not a full application regression. Keep the original bounds assertions with improved diagnostics. Full CI pending.
