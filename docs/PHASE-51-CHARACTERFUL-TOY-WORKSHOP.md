# Phase 51 — Characterful toy workshop

## Plan
- Make the existing penguin more expressive through slow breathing and painted feather and foot detail.
- Enrich all seven existing workshop people with miniature eye reflections, clothing stitches and pocket highlights.
- Distinguish the existing glass-jar, window and family labels with warm pastel paper treatments, retaining active/focus styling.
- Retain every original illustration, prior effect and control. No new settings or gameplay.
- Extend the existing fast browser checks and current screenshots.

## Implementation
The original belly ellipse is retained in a local breathing group; its surrounding silhouette, head tilt, eyes, scarf, flippers, feet, snow crystals and frost dust stay independent. The eye reflections follow the existing blink groups. Clothing details are pointer-inert SVG and copy with the exact existing artwork. The new ambient animations use fixed element counts and CSS only, follow existing pause and reduced-motion behavior, and do not change controllers or game timing. No assets, dependencies, timers, routes or controls are added.

## Verification
Extend existing workshop regressions for original art counts and clone parity, local transform and opacity sampling, fixed parent matrices, route isolation, pause/resume and reduced motion. Current test counts remain 36 fast browser cases, 20 release tests and ten screenshots (two capture cases). CI and actual visual review pending. Based on merged green Phases 46 and 50; the corrected Persian name is preserved.
