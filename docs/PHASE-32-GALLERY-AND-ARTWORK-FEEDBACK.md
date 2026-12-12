# Phase 32 — gallery and artwork feedback

This phase improves the entrance and the three illustrated notebooks without changing any playable mechanic.

## Gallery
- Full-width 16:9 art above readable labels at 320–440 px; existing horizontal cards remain for larger phones.
- Two columns with the final drawing centered at tablet widths 761–1000 px; three columns above 1000 px.
- Per-drawing paper colors, layered card shadows, framed introduction, focus outlines and softly zooming art on hover or keyboard focus.
- All seven edition links remain static and accessible. No JavaScript, new assets, navigation changes or remote resources.

## Illustrated notebooks
- Soft shadow and a single 480 ms opacity emphasis on existing control SVGs during hover or keyboard focus.
- More legible heading and ambient settings paint. No control transforms, hit-region changes or animation timing changes to gameplay.
- Reduced-motion disables the new motion. Focus and static contrast remain available.

## Verification
Responsive tests at 320, 390, 768 and 1280 px; native keyboard access, static gallery markup, stable control bounds, pointer-inert artwork and reduced-motion behavior. Desktop/tablet/mobile screenshot captures. CI and actual visual review are required before merge.
