# Phase 7 — Unified 2D UI/UX

Baseline main: `8ca5a55cce4bcfd207f290cef8ddf78da1b63d28`. [Main workflow 48105636135](https://github.com/hmmftg/mohammad-java-land/actions/runs/48105636135) completed successfully, including Pages.

## Scope
- Separate collection route preserves existing bookmarks. Three schematic locally authored SVG covers and Persian descriptions.
- Shared 2D palettes (teal, blue, rose), layered framing, elevated controls, stronger selected states and decorative active emphasis. Geometry, mechanics, outcomes, flags, timers and action code are unchanged.
- All games gain a collection link; fixed small-screen header reserves status space. No new game objects, runtime framework, audio or external services.
- Existing browser guarantees remain. Intentional link allowlist and keyboard sequence changes reflect the extra link. New tests cover routing, link dimensions, no overflow, keyboard focus, stable selection positions and all three games at 320, 360, 390, landscape and desktop widths. The release manifest covers all four routes.

## Verification
CI captures actual screenshots in `docs/screenshots/phase-7/`. Existing historical screenshots remain. The covers are illustrations, not screenshots. Static syntax checks are not equivalent to browser testing; review CI output and actual rendered images before merge. Physical-device testing, formal accessibility audit and visual approval remain outstanding.

## First-game coordinate correction
The shared polish did not address a pre-existing SVG placement collision: the action container used `effect-converge` or `effect-weave`, and CSS animated its placement transform as well as the child artwork. Other locally translated shapes could pass their intended point. The coordinate fix keeps the outer target transform immutable; a separate symbolic artwork preview moves from the toolbar's projected upper-panel entry to the mapped target, then resolves at that exact point. No lower-to-upper mapping, mechanics or durations change. See `FIRST-GAME-COORDINATES.md`.
