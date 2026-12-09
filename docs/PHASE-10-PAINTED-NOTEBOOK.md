# Phase 10 — Painted living notebook

Baseline: `b8aec87d60b7de0c7badfd2b3d56698217234853`. [Main workflow 48332782363](https://github.com/hmmftg/mohammad-java-land/actions/runs/48332782363) completed successfully, including Pages publishing: 12 release/readiness, 75 behavioral, 7 screenshot tests.

## Concept direction and boundaries
The generated Persian concept board is the visual reference: cream notebook paper, purple/green/orange grouping, colorful outlines, jewels, flower motifs, ripples, ornamental highlights, friendly expressions, and independent moving parts. It is not a new game specification. Preserve original drawings and the existing identifiers, counts, labels, flags, map geometry and outcomes. Do not introduce the concept's invented scenery, extra objects, or changed ship control shapes. The runtime remains editable SVG/CSS, not a flattened raster image.

## Changes
- All three games and collection: richer colored notebook accents and paper texture, illustrated card surfaces, stronger decorative outlines.
- Game 1: ten original tool artworks gain distinct inset illustrations and stars, jewel and petal movements, colored folded layers, and softened light. The toolbar and flight preview share the exact same artwork; no controller, path or endpoint changes.
- Game 2: water beads and ripples, soil stones and bowl ornament, shrine inlays and warm window highlights, ship water ripples and four colored window inserts, hull decoration, eight faces with blush and hair detail. No additional characters or changes to existing interactions.
- Game 3: metallic ring reflection, layered ring detail, shrine ornament, textured containers and block, pilot propeller, dial and four-branch ornaments, vehicle trim, window and boat reflections, individual face details. New rotating local elements have stationary nested anchors, not moving placement groups.
- New animations are bounded and use existing active states. Reduced motion disables new movement; no new runtime packages, external requests or gameplay state. No changes to CI workflow or previously verified release gates beyond registering the new stylesheet.

## QA
New Playwright checks cover art reuse, count invariants, active/idle light effects, actual rendered local rotation pivots, reduced motion, real Tab order and no horizontal overflow. Existing 40 first-game coordinate combinations remain untouched. CI captures 14 additional actual screenshots at desktop/mobile sizes. Full browser execution and actual screenshot review remain pending until CI; no manual designer/device approval is asserted.
