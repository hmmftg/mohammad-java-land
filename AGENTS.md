# Project rules for AI coding agents

Read `design/DESIGN-SOURCE.md` before changing any visible game element. It records drawing evidence, owner-approved clarifications, and uncertain interpretations.

1. Mohammad-Java is the original game designer.
2. Treat the original drawing as the authoritative visual design.
3. Add visible elements only when the drawing supports them; get explicit owner approval for any exception.
4. Keep one playable screen with both notebook panels visible: the upper panel displays game actions; the lower panel contains the equipment controls and original map. Do not add conventional menus, screens, maps, worlds, or unrelated mechanics.
5. Keep all player-facing text and accessible names in Persian.
6. Preserve the drawing’s spatial composition and icon order.
7. Keep production static and free of runtime dependencies, APIs, analytics, and data collection.
8. Use relative asset paths so the game works under /mohammad-java-land/ on GitHub Pages.
9. Maintain Playwright behavior tests and actual desktop and mobile screenshots.
10. Keep all interactions gentle and suitable for children.
11. Keep the implementation independent, small, and based on HTML, CSS, JavaScript, and SVG.
12. Record uncertain visual interpretations in `design/DESIGN-SOURCE.md` before changing them. Keep uncertain equipment identities documented and easy to correct.
13. Commit only the privacy-cropped reference; never commit the original photo or personal information.
14. Keep the game specific to this drawing; do not turn it into a general game framework.
15. Add features only when the project owner explicitly requests them.

## Phase 2 interaction rules

- Mohammad-Java remains the designer. Improve the accuracy and clarity of his drawn ideas without replacing their composition or order.
- Activating any existing lower-panel equipment icon immediately performs its corresponding fictional action in the upper panel; it never requires a second click or a new action button.
- Keep the ten existing equipment icons and four existing lower-map territories. Lower-map selection by itself must not trigger an action.
- Give all ten provisional tool interpretations distinct, short, harmless animations. The shared game result is to make the mapped region safe; do not add realistic targeting, damage, or flag-based scoring.
- Preserve the upper panel’s drawing-derived elements and keep its unidentified flag neutral. Do not infer a national identity for any ambiguous flag.
- Use local, accurately proportioned SVG flag assets. Cite their geometry sources and asset licensing status in the design document; keep all assets local at runtime.
- Render temporary effects inside the correct panel coordinate space, clip them to that panel, and remove them when the action ends.
