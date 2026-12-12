# Phase 35 — Notebook activity feedback

All three illustrated headings display a small Persian status indicator, synchronized directly through CSS with the existing controller action state. The visible labels are ready, displaying and finishing; the finishing state is used only when the controller actually exposes it.

- The indicator reserves the same space for every label and adds no interactive element, extra tab stop, timer or observer.
- A soft activity-dot pulse emphasizes a busy state; the dot stays static when ready or reduced motion is enabled.
- Existing leaf ornaments receive slow, staggered opacity highlights that follow the ambient pause controls.
- Existing accessible live status regions remain authoritative, avoiding duplicate announcements. The indicator is a visual companion, not a new game mechanic.
- No changes to canonical HTML, classic/picture editions, gallery assets, gameplay controllers, interaction coordinates, or release ceiling.

Verification covers four viewport widths, real controller states, stationary header/indicator geometry, original status regions, keyboard focus, pause/resume, reduced motion and screenshots. Full CI and manual visual review remain required.
