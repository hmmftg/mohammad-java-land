# Project rules for AI coding agents

Read design/DESIGN-SOURCE.md before changing any visible game element. It records what the notebook drawing supports and which interpretations are uncertain.

1. Mohammad-Java is the original game designer.
2. Treat the original drawing as the authoritative visual design.
3. Add visible elements only when the drawing supports them; get explicit owner approval for any exception.
4. Keep one playable screen. Do not add conventional game menus, buttons, maps, worlds, or mechanics.
5. Keep all player-facing text and accessible names in Persian.
6. Preserve the drawing’s spatial composition and icon order.
7. Keep production static and free of runtime dependencies, APIs, analytics, and data collection.
8. Use relative asset paths so the game works under /mohammad-java-land/ on GitHub Pages.
9. Maintain Playwright behavior tests and actual desktop and mobile screenshots.
10. Keep all interactions gentle and suitable for children.
11. Keep the implementation independent, small, and based on HTML, CSS, JavaScript, and SVG.
12. Record uncertain visual interpretations in design/DESIGN-SOURCE.md before changing them.
13. Commit only the privacy-cropped reference; never commit the original photo or personal information.
14. Keep the game specific to this drawing; do not turn it into a general game framework.
15. Add features only when the project owner explicitly requests them.
