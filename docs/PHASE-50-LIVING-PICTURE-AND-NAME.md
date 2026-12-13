# Phase 50 — Mohammad-Javad's living picture book

## Plan
- Correct the Persian name to محمدجواد across the nine published HTML pages, canonical generator/template and README.
- Preserve the original image, existing effects and all ten picture controls.
- Add local illustrated wave, leaf and heart motion to direct water, soil and family interactions.
- Improve existing pressed/selected control feedback without adding options or altering hit rectangles.
- Extend existing fast navigation and picture tests.

## Implementation
The first commit replaces the old Persian name and checks all seven playable page titles and the two gallery entries. Root and first-edition template parity are checked before committing. The second commit adds three bounded SVG decorations per direct interaction, clipped to the original normalized hit region. They reuse the existing effect container, timer and cleanup; tool actions do not invoke the additional direct-interaction decoration. Reduced motion uses static artwork. The original bitmap, previous art, effects and settings are unchanged. No new dependencies, assets, controls, routes, or timers.

## Verification
Existing tests check Persian labels, title and original navigation, animation names, local motion, bounded effect counts, cleanup, pointer isolation and reduced motion. Existing 36 fast browser cases, 20 release checks and current ten screenshots are retained. GitHub CI and actual visual review are pending. Historical screenshots and historical documentation are not rewritten; the live site name is corrected. Repository slug and English project identifiers remain unchanged.
