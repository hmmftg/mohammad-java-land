# Interactive picture edition

The owner selected a new full-screen AI-generated maritime illustration and requested clickable elements directly on that image. The full composition is retained as a 1448x1086 WebP (589268 bytes, Git blob 104ddd83c6a22f2440dcd99f886bfa0ce2b75955). The WebP is lossily optimized, not a pixel-identical PNG. No repeated paper lines, atlas or nine-slice texture is used here.

## Interaction
Ten native buttons follow the visible objects using percentage positions relative to the 4:3 board. Water/soil/shrine produce local visual effects and Persian feedback; the family, ship and castle produce local decorative effects; three illustrated tools can be selected and the green button starts a short decorative display. All effect layers are pointer-inert, action-scoped and cleaned up on completion, page hide and motion preference change. Keyboard and reduced motion are supported. The smallest mobile hit boxes are at least 24 CSS px; desktop targets are larger.

The new image has a single castle, three visible family figures and a printed action trail, not the original seven map markers or eight individual family figures. The picture edition is deliberately independent and does not implement the original map mechanics. Existing classic and illustrated editions remain available and unchanged. The printed trail and crosshair are baked into the image and are not moving geometry; separate foreground motion, such as rigged family limbs, would require layered source artwork. No new gameplay scoring or combat mechanics.

## QA
A standalone equivalent was exercised in Chromium at 320, 390 and 1280 px: all ten hit centers, nine action sequences and cleanup passed with reduced motion and no JS errors. The repository adds actual-route, keyboard, action-lock, reduced-motion and screenshot checks. Full GitHub CI and production deployment are pending.
