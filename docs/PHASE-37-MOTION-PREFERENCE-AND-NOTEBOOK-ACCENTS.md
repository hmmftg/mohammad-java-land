# Phase 37 — Motion preferences and notebook accents

A tab-local ambient preference is now shared by the three illustrated notebooks. Pausing the meadow also pauses maritime and workshop decorations when navigating in that tab, including reload and back/forward restoration. A new tab defaults to the prior behavior unless its browser duplicates session storage. If storage is blocked, the current page control still works. No data leaves the browser.

The existing pause buttons gain an animated three-bar motion glyph while running and a stationary two-bar pause glyph while paused, with unchanged Persian action text and aria-pressed. A small native SVG divider uses a leaf, wave or snowflake motif appropriate to each drawing. The divider's local opacity animation respects ambient pause, and reduced motion disables both additions. Gameplay and action feedback are independent of this preference.

No new controls, asset requests, routes, gameplay changes or canonical HTML changes. The first illustrated controller no longer owns its ambient button listener; the shared notebook UI owns it once for all editions.

CI adds navigation/reload/back, real interaction, storage-denial, four viewport and screenshot checks. Full browser validation and visual review remain required.
