# Phase 11 — separate illustrated editions

Baseline: `385f418667a2a4c65b2cdd25d32870fe86f99f23`. Main run 48335558305 succeeded.

## Actual artwork, not another simplified redraw

The user requested new versions using the appearance of the generated concept pictures. Five local WebP rows (480×80 pixels each, six 80×80 cells per row) are cropped from the generated sticker sheet and the detailed generated UI mockup. The actual generated art is used for the ring, colored marker, red ribbon, banner, luminous square, cartoon vehicles, rocket, glider, light, flower, water, soil, shrine, wheel, lever, horn, red keyring, decorated box, vials, pilot, wheeled/ tracked vehicle, round symbol, wing, boat, family, rotor, ship, four figures and portrait. The source board is not shipped as a flat screen. The crops are resized and optimized, so larger illustrations are not pixel-identical full-resolution reproductions. All five binary Git object hashes were compared with local prepared assets.

Artwork slots: see `public/js/illustrated-art.js`. Total WebP bytes: 26,984. Images are local, cream-backed, and clipped to their individual cells in nested SVG viewports. No external runtime image request.

## Routes and behavior

- Existing classic /, /new-version/, /third-version/ remain unchanged.
- New /illustrated/first/, /illustrated/second/, /illustrated/third/ share the original controllers and action lifecycle. Their HTML is reproducibly derived from the corresponding classic page; each includes a version switch and collection links.
- Collection has six independent links, three classic and three illustrated. New labels are Persian and visible at mobile widths.
- First: illustrated ten-tool tray (two rows), detailed decorative mountains, trees, water and portrait, existing map and crosshair retained. The toolbar and flight preview reuse the same art definition. A banner is used as the concept-board rendition of the linked-ribbon motif; no rule change.
- Second: actual water/soil/shrine stickers, actual ship illustration, decorative wheel/lever/horn imagery for the three existing controls. The original control names/actions and map are retained; they are not new steering, speed or sound features. Eight individually animated family figures remain as in the original drawing rather than replacing them with the three-person concept art.
- Third: roomier three-column gallery with generated keyring, box, vials, pilot, luminous window, round symbol, boat, vehicles, four figures, wing and rotor. Unmatched small block, figure frame, dark tile and large shape keep canonical art. The original five objects and eleven panels remain. The original controller clones the updated panel SVG for effects.
- Local rotating crops and gentle glints are decorative, use the existing action states and respect reduced motion. No new combat, scoring, lives, collection counts, audio, levels or new gameplay controls are imported from the mockup.

## QA and maintenance

`npm run sync:illustrated` regenerates the three new entry pages. Release tests verify synchronization and all seven canonical routes; the existing payload limit stays at 1.5 MB. WebP MIME and manifest inclusion are explicit. Tests cover new/old navigation, local image decoding, counts, responsive overflow, symbolic action cleanup, local pivot and reduced motion, and the original exact destination. Existing classic coordinate tests remain unchanged. Actual desktop/mobile screenshots are captured by CI. Static syntax and asset hash checks are not equivalent to full browser validation or designer approval.
