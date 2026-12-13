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
16. Use the designer's owner-confirmed Persian name محمدجواد in current user-facing text, credits, metadata and source templates. Keep repository and deployment URL identifiers unchanged.
17. Owner direction (Phase 48 onward): improve visual richness, animation and child-friendly presentation additively. Do not remove existing visual details merely to simplify the code or interface, and do not add configuration switches. Preserve existing artwork, accessibility, reduced motion and gameplay. Use bounded, lightweight effects and extend existing regression coverage.

## Phase 2 interaction rules

- Mohammad-Java remains the designer. Improve the accuracy and clarity of his drawn ideas without replacing their composition or order.
- Activating any existing lower-panel equipment icon immediately performs its corresponding fictional action in the upper panel; it never requires a second click or a new action button.
- Keep the ten existing equipment icons and four existing lower-map territories. Lower-map selection by itself must not trigger an action.
- Give all ten provisional tool interpretations distinct, short, harmless animations. The shared game result is to make the mapped region safe; do not add realistic targeting, damage, or flag-based scoring.
- Preserve the upper panel’s drawing-derived elements and keep its unidentified flag neutral. Do not infer a national identity for any ambiguous flag.
- Use local, accurately proportioned SVG flag assets. Cite their geometry sources and asset licensing status in the design document; keep all assets local at runtime.
- Render temporary effects inside the correct panel coordinate space, clip them to that panel, and remove them when the action ends.

## Second drawing version

- Keep the Phase 2 game as the default entry. Its Persian «نقاشی جدید» link opens `public/new-version/`; the new page has a Persian link back to `../`.
- Treat `design/DESIGN-SOURCE.md` as the interpretation record for both drawings. The second drawing has its own SVG scene and interactions, while sharing the existing local flag assets.
- Preserve the new drawing's three upper special items, lower ship and three gun controls, family row, and seven map locations in the owner's left-to-right order: U.S., U.S., Israel, Israel, Iran, Iran, Iran.
- Let players select or deselect at most three opposing markers. The three Iranian locations stay as fixed origins paired left-to-right with the ship's guns top-to-bottom.
- Each gun animates from its paired origin and produces temporary, non-graphic marker glows. Each special item shows its assigned Persian phrase, moves the family row, and animates all three guns. Preserve selected markers during actions.
- Keep the aircraft and missile motifs symbolic and child-friendly. Do not depict injuries, casualties, realistic impacts, or damage.
- Keep both static pages compatible with the repository URL prefix, and test direct loading and links in both directions.

## Phase 3 presentation rules

- Maintain the common 2D visual system and locally authored assets; preserve each original object's ID and game mechanics.
- Native controls may replace SVG interactive wrappers without adding controls. The original toolbar may wrap to two rows of five on narrow phones, keeping its drawing order.
- Use at least 44 CSS-pixel primary tool controls, keyboard focus, non-color-only selection cues and temporary Persian feedback.
- Keep the existing navigation links only. Do not add a menu, audio control, new scenery, countries, targeting mechanics or damage.
- Preserve historic screenshots and capture current browser screenshots under `docs/screenshots/phase-3/`; review actual visual output before approval.


## Phase 4
- Keep character/object movement decorative, symbolic and reduced-motion compatible. Do not alter action outcomes or targeting.
- Preserve the local OFL font and license. No remote runtime font or audio services.
- Preserve existing selection geometry and identities; invisible hit areas must not overlap competing controls.
- Clear transient effects and timers on navigation/visibility changes; preserve already completed state.
- Keep designer answers unconfirmed until provided. Capture Phase 4 screenshots in their own directory and require manual visual approval.

## Phase 5 release gate
- Do not add gameplay features in release preparation. Keep both existing routes and original mechanics.
- `npm run verify` includes release checks and browser tests. Pages artifacts are unique per run attempt.
- Generate `public/release.json` only in the deployment workspace; verify the exact deployed revision and public file hashes after publishing. No game runtime code requests the manifest.
- Do not publish a release or tag until CI, deployment, actual screenshot review and owner/designer approval are recorded. Never invent approvals or performance results.


## Third drawing
- Preserve the two existing routes and the third route `public/third-version/`. Read `design/THIRD-DRAWING.md`. Keep the third drawing symbolic, local, Persian and two-dimensional. Do not assign unconfirmed identities or new combat mechanics.
- Maintain third-version tests and screenshots. No original photograph in public or git.
- Include all three routes in the release manifest and post-deployment integrity checks.


## Phase 7 shared presentation
- Owner requested the separate collection page and shared visual polish. Preserve the three existing routes, geometry, flags, counts and outcomes. Only the collection navigation link is added inside each game.
- Shared UI: `public/css/ui-shell.css`, `ui-components.css`, `ui-motion.css`. Preserve stable header dimensions and 44px navigation/control targets. Motion must stay decorative and reduced-motion compatible.
- Collection thumbnails are locally authored schematic previews, not screenshots. Capture actual Phase 7 screenshots separately; include collection in release verification.


## Phase 8 playability polish
- Owner requested further UI/UX refinement. Permit only contextual Persian instructions in the existing reserved feedback area and short labels on existing controls. Preserve original accessible names, object order, counts, coordinates, outcomes and all three existing game routes.
- Keep `ui-playability.css` scoped to presentation. Never introduce transform transitions on target, crosshair, or flight placement containers. The coordinate regression suite is mandatory and must not be weakened.
- Capture current screenshots separately; do not claim visual or physical-device approval without evidence.


## Phase 9 detail and workflow corrections
- Decorative SVG details may refine existing objects only. Animate local artwork parts, never target/marker/flight placement transforms, hit areas, or real-world weapon behavior. Preserve counts and labels. Keep reduced-motion static and transient effects cleaned up.
- Static guides and status areas are not sequential focus stops; preserve the real keyboard navigation assertions. Do not mask regressions by calling focus directly in Tab-order tests.
- Pages artifact readiness checks must use the exact upload ID and attempt-specific name, bounded retries, no duplicate upload/deploy, and mandatory post-deploy integrity verification.


## Phase 10 painted notebook
- Owner requested the generated concept board as visual direction. Use its cream paper, purple/green/orange accents, decorative jewel/flower shapes, reflections and part movements. It is not authoritative for new objects, identities, flags, counts, mechanics, or geometry. Do not copy the flat concept board into the runtime.
- Keep local SVG part origins explicit (nested stationary anchor + animated child). Do not alter action controller code, projectile paths, crosshair positions or existing hit areas. All new paint effects are decorative, pointer-events:none and reduced-motion compatible.
- Preserve all existing test assertions and release/deploy gates; actual screenshots require manual review.


## Phase 11 illustrated editions
- Owner requested independent illustrated editions, using the generated concept images directly. Preserve the three classic routes and original controllers. New routes are derived from canonical HTML via `npm run sync:illustrated`; do not maintain independent copies of gameplay.
- The five local WebP rows contain cropped generated art. Use only matching artwork; preserve ambiguous objects and the eight original Game 2 family figures. Do not copy mockup counters, stages, scores, pause/sound controls or new mechanics. Keep the existing flag identities and coordinate mappings. The first game's new scenery is decorative only.
- Rotate local cropped artwork in fixed viewports, never placement containers or target markers. New art must be pointer-inert, locally hosted, reduced-motion compatible and included in release integrity checks. The collection must retain separate classic and illustrated links. Keep the 1.5 MB release budget.


## Production illustrated notebook
- Use actual source crops from the owner-approved extraction, not another simplified icon redraw. Native crop sizes and SHA-256 are in `public/js/production-assets.js`; source mappings and masks are in `docs/production-assets.json`.
- Keep generated illustrated entry pages synchronized; classic routes remain untouched. Frame and button source slices must not replace real text or interaction semantics. Do not copy mockup counters, additional controls, or target markings as live game state.
- Local cutout parts use an explicit symmetric pivot canvas; remove their pixels from the static base. Do not animate arbitrary image/background crops, hit areas, map markers, or flight transforms. Keep existing original coordinate and keyboard tests.
- The 411-asset extraction is a design reference archive containing duplicate/alternative/printed-state references. Only runtime-suitable assets are used. Keep the 1.5 MB release budget and inspect actual screenshots before claiming exact visual approval.


## Picture edition of drawing two
- Owner requested the exact generated UI as a clickable picture. This independent optional edition is a visual interaction prototype, not a replacement for the original seven-marker gameplay. The base image is a local full-size WebP; hit rectangles are relative to its unchanged 4:3 view. Keep real native buttons, Persian accessible names, live feedback and keyboard focus.
- The image contains a single castle and a printed action trail; those are static picture details, not live target state. Local effects are decorative only. Preserve all earlier routes and controllers; do not infer missing map targets or modify their mechanics. Keep the 1.5 MB release budget.


## Living first edition
- Owner approved the two-section HUD/results preview as the replacement for illustrated drawing one. Classic game stays unchanged. `scripts/templates/first-illustrated.html` is now the canonical source for that illustrated route; the other two still derive from classic pages.
- Preserve the ten decorative tool choices, four fictional landmarks, native controls, Persian feedback and separate ambient/motion transforms. Flags remain visual identifiers. The owner subsequently requested a purely cartoon toy-castle collapse and flag flame result (see below); no scoring, real-world weapon modeling, or human injury. Reuse actual extracted art where it matches, keep clean gradient paper without repeated background lines.
- The illustrated edition has its own scene coordinates; the classic coordinate regression suite is unchanged. Check visibility, replay, reset, reduced motion and cleanup before approving.

- Owner requested replacement of all cropped interactive Game 1 stickers with authored SVG. `tool-svg.js` is the canonical art source. Install paint definitions once; all instances share the same vector geometry. Keep local rotation pivots independent from placement, and keep raster scenery and other game editions unchanged. Tests must reject image/foreignObject within Game 1 tool artwork, and retain asset integrity checks for static scenery.

- Living Game 1 scenery is authored in `scenery-svg.js`: no cropped AI image, raster trace, image element or foreignObject inside the results scene. Preserve all nine placements, original landmark coordinates and controller behavior. Decorative foliage, windows, smoke, lighthouse beam, boat and harbour effects must obey ambient pause and reduced-motion preferences. Retain the notebook atlas outside the scene and all assets used by other editions.

- Owner requested a fictional toy-castle collapse with a stylized flag flame effect after arrival in the living first edition only. Use separate decorative SVG result layers and local transforms; preserve all scene coordinates, flag identities, flight timing and original routes. One completed result remains visible until another display or reset. Replay restores the intact model before starting; cancellation while active restores it. Reduced motion shows the static result. Do not model real structures, damage physics, human casualties or add new combat mechanics.

- Phase 21: owner approved the fictional aircraft and rocket catalogue for the living first edition. `tool-catalog.js` is the canonical presentation metadata and preserves the ten stable `tool-NN` IDs; `tool-svg.js` contains original vector toy aircraft artwork, shared paint servers, and independently animated decorative rotor/propeller/reflection groups. Do not copy real weapon designs, add operational characteristics, or alter existing scene geometry or controller behavior. Preserve all earlier routes and verify reduced motion and artwork parity at 320, 390, 768 and 1280 pixels.

- Phase 22: replace the second illustrated edition's cropped special objects, ship, shore and control icons with original native SVG. Reuse the fictional display artwork catalogue from drawing one for the three icons. Preserve the existing classic controller, selection count, original hit areas, eight family members, seven markers and all routes. Do not introduce operational weapon details or new targeting behavior; motion additions are decorative artwork only. Notebook ornaments may retain their original atlas. Tests verify vector-only page content, responsive geometry, paint references, reduced motion and screenshots.

- Remove tiled paper and binding background textures from the collection and illustrated editions. Use clean solid cream page surfaces; retain intentional frame/button assets and the separate picture board. In illustrated Game 2, the shared controller may reuse the activated control's existing fictional SVG artwork as its visual display; do not modify flight mechanics, timing, coordinates or selection rules. Keep classic artwork as the fallback. Regression coverage must verify untiled surfaces, no paper/binding requests, matching artwork and cleanup.

- Phase 24: illustrated third drawing uses original native SVG for all five upper objects, eleven lower panels and the decorative penguin. Preserve all original IDs, labels, panel order, default anchor, selected-object behavior and existing controller timing. Keep ambiguous shapes abstract, and do not introduce new combat mechanics. Local CSS animations have independent pivots and obey reduced motion. Shared paint definitions are installed once and the original controller clones the exact selected panel artwork. Header ornaments remain separate; no image or foreignObject inside the object and panel artwork. Register the new module in release validation and test all four viewport widths.

- Phase 25: root and `collection/` are the shared game-selection entrance; migrate classic first game to `classic/first/`, preserve the other six playable edition routes. Use the canonical `scripts/navigation.mjs` route catalogue and static navigation markup with distinct game and edition rows, Persian labels and current indicators. Switch drawings within the current edition where available; picture edition falls back to illustrated on other drawings. Keep navigation separate from gameplay feedback, retain clean backgrounds, preserve all game controllers and verify nine routes under the Pages prefix. Collection cards prioritize new editions; classic and picture choices remain directly accessible.

- Phase 26: root and collection share a clean static SVG gallery. Build three decorative previews from the existing authored vector scenery, maritime and workshop modules with `scripts/collection-covers.mjs`, synchronized by `npm run sync:illustrated`. Keep exactly seven edition links, no runtime script on the collection, no raster gallery imagery, original designer credit and Persian RTL. No gameplay or route changes. Enforce the release budget and verify actual image decode, accessibility and desktop/tablet/mobile layouts.

- Phase 27: refine the three illustrated editions using noninteractive ambient vector details (sky birds/sun rays, shore flowers/shells, penguin ice/snow). Use stationary outer groups and local decorative motion only. Provide accessible ambient pause/resume in illustrated drawings two and three, retain the first drawing's existing ambient toggle, and honor OS reduced-motion preferences. Pause settings affect only local ambient animation, never gameplay timers. Simplify individual control frames and improve focus/selection clarity without changing hit regions, game controllers, routes, original object identities, or gallery generation. No new raster assets. Verify 320/390/768/1280px, native SVG, pause/resume, ordinary interaction cleanup and screenshots.

- Phase 28: refine the eight original family figures in illustrated drawing two with decorative clothes, shadows and independent face motion; refine existing workshop people and penguin with local face, blink and scarf animations. Keep all original figure placement, counts, scales, existing limb animations, gameplay controllers and paths unchanged. New character motions obey ambient pause and OS reduced motion. Give Persian labels more room on compact drawing-one screens without changing controls or interaction behavior. Regenerate the third gallery SVG from canonical artwork. No new raster art or release budget increase. Verify responsive labels and stationary outer groups, reduced motion, isolation and screenshots.

- Phase 29: archive superseded raster sprite rows, object/sticker/rig atlases, unused paper/binding textures and the historical renderer under docs/archive; keep original bytes and historical source manifest, validate active and archived assets separately. Do not publish archived files. Refine the three illustrated environments with native water shimmer, mountain haze, meadow detail, shoreline foam and workshop lighting. Use pointer-inert inner decorative motion, respect pause and reduced motion, preserve exact cloned panel artwork and all gameplay behavior and routes. Retain the 1.5 MB release ceiling and test all nine routes for retired asset requests, responsive ambient effects and screenshots.

- Phase 30: refine existing illustrated notebook control paint, focus, selection, ambient pause and status feedback; animate existing header ornaments by opacity only and existing progress paint without changing its value or timing. Preserve every route, controller, placement, artwork and hit region. Verify reduced motion, fixed ornament bounds, mobile touch sizes and screenshots. No new raster art or controls.

- Phase 31: enhance existing cloud, shore and penguin ice surfaces using local SVG highlights, stationary placement and opacity-only ambient effects. Refine selected and active control paint without moving controls, changing timings or introducing new game state. Keep canonical gallery artwork and classic controllers unchanged. Verify pause, reduced motion, stable bounds, active feedback and desktop/mobile screenshots.

- Phase 32: improve both static gallery entrances with full-width small-phone previews, a two-column tablet layout, themed card surfaces and bounded decorative hover/focus effects. Enhance existing illustrated control art with pointer-inert opacity feedback and focus paint. Keep seven edition links, no gallery runtime script, all controller geometry and action states unchanged. Verify four viewport widths, real keyboard navigation, reduced motion and screenshots.

- Phase 33: refine nine meadow blooms, family textile details, three special-item paper rims and the penguin scarf with local optional motion and readable labels. Preserve original placement and hit geometry.

- Phase 34: layer mountain facets, snowcap highlights, ship glass reflections and printed workshop platforms behind existing artwork. Preserve all placement and clone parity; native SVG details are pointer-inert, locally animated and honor ambient pause and reduced motion. Refine illustrated heading, navigation and idle display surfaces without changing layout. Keep gallery generation, routes, controllers and release ceiling unchanged; verify responsive geometry, pause and clone parity.

- Phase 35: add a persistent visual Persian activity indicator to the three illustrated headings, reflecting existing idle/active/resolving root attributes without new state, focus stops or live announcements. Reserve label space across state transitions; animate only the tiny activity dot and existing decorative corner ornaments. Ambient pause affects corner motion only, and reduced motion disables both additions. Verify real interactions, stable heading geometry, accessible status regions, route isolation and responsive screenshots.

- Phase 36: animate three decorative meadow butterflies with fixed body placement, four glass condensation droplets, and a penguin expression accent. Keep these native SVG layers pointer-inert and outside all interactive placement and cloned artwork. Improve selected-label emphasis and paused-motion affordances without altering geometry. Validate local motion, ambient pause, reduced motion, route isolation and responsive screenshots.

- Phase 37: share the existing ambient pause setting across illustrated editions in the same browser tab, with reload and back/forward reconciliation and safe storage fallback. Keep gameplay timing independent and retain original buttons, accessible labels and attributes. Add a small animated motion icon and theme-specific native header motif; support reduced motion and ambient pause. Verify navigation persistence, storage denial, accessibility and unchanged game state.

- Owner direction (Phase 38 and onward): this is a children's game. Prioritize visible, colorful, playful artwork, friendly expressions, responsive touch-friendly presentation and imaginative ambient animation over settings, switches, modes or configuration UI. Do not introduce additional on/off controls. Preserve existing accessibility and reduced-motion behavior; avoid incentives tied to conflict or harm. Keep visual additions grounded in existing artwork and presentation details.

- Phase 38: give the existing illustrated sun a friendly face and gentle blink; detail the existing sprout with leaf highlights and dew; enhance the penguin's eye highlights and animate the four existing snow crystals at local pivots. Refine both static collection entrances with colorful scrapbook paint and a bounded ribbon effect. No new objects, settings, links, mechanics, controllers, artwork assets or hit regions. Verify original motion settings, local animation geometry and responsive screenshots.

- Phase 39: prioritize children's visual delight over settings. Detail the existing butterfly wings, ship hull, family eyes and penguin scarf; provide a brief sticker pop for harmless workshop object selection only, not for conflict or action outcomes. Use local native SVG, preserve controls and hit areas, keep original gameplay and accessibility. Polish existing gallery play labels without additional links. Verify repeatable selection, stationary geometry, reduced motion and responsive screenshots.

- Phase 40 CI policy: keep a small, maintained fast gate using Playwright's @fast tag, plus the 20 release tests. Reuse shared responsive/navigation, gameplay and artwork tests instead of duplicating four-viewport suites for each decorative change. Extend the existing shared artwork/animation coverage or add a narrowly scoped regression only when necessary; keep an approximately 30–40-test fast gate. Preserve every historical test in npm run verify:full. The current screenshot suite lives in tests/latest-screenshots.spec.js; do not add another permanent historical screenshot suite for each cosmetic iteration. Ordinary PR CI runs fast validation and only current screenshots when visual files change; full regression is manually dispatched or weekly. Do not weaken assertions, change gameplay timing to accelerate tests, or bypass the Pages deployment gate.

- Phase 41: bring the existing picture-based ship edition to life using pointer-inert vector glints and wave reflections on the original image, colorful family heart motion, and a friendly feedback panel. No new settings, controls, routes, state, timings, or image assets. Preserve ten hit regions and all transient cleanup. Extend the existing tagged sea-picture tests and current screenshot suite; no new phase-specific test file.

- Phase 42: enrich the four existing cottages with tiny curtains and flower boxes, the maritime smoke/wake with pastel highlights, and the penguin with an independently tilting head. Preserve original local artwork, stationary placement, scarf and limb pivots, controls and clone parity. Refine existing panel shadows without layout changes. No new settings, rewards, mechanics or assets. Extend existing tagged artwork checks and current screenshots only.

- Phase 47: enhance the second illustrated edition with local seabird flapping, seven colored cabin curtains, staggered idle family gestures, and distinct pastel card paint. Keep original walking animations, controls, map interactions and outcomes unchanged. Reuse existing maritime regressions and screenshots; no new settings or test suites.

- Phase 43: focus on movement choreography rather than additional controls. Demonstrate a fixed, non-physical curved paper-toy animation with tangent rotation within the existing picture-edition rocket card, independent of map interactions and outcomes. Add local looping butterfly motion with independent wing pivots, and a dashed selected-card outline. Preserve original hit regions, game timers, state, artwork and reduced-motion behavior. Extend existing tagged tests; no new phase suite.

- Phase 44: enrich the local picture-edition paper toy with six warm-colored paper confetti particles that flutter and fade within the original card clip. No physical exhaust model, map interaction changes, or extra emitter/timers. Add six softly drifting penguin snow-dust accents, colorful bubble/steam paint, and a raised paper feedback surface. Keep existing controls, action timing, reduced motion, cleanup, and the 36-test fast gate unchanged in count.

- Phase 46: give the existing third-drawing jars six rising glass bubbles, decorate the existing window with pastel curtains and twinkling reflections, and stagger the penguin's original flippers into a friendly wave. Preserve original artwork, control geometry, clone parity, accessibility, reduced motion and current gameplay. Improve existing card press feedback without adding options or controls. Keep the existing fast test and screenshot counts.

- Phase 51: deepen the workshop's character appeal through gentle local penguin breathing, feather strokes and golden foot highlights, plus painted eye glints and clothing stitches for the seven existing figures. Preserve the original head, limbs, blink, scarf, snow, wardrobe and all cloneable artwork. Keep current Persian text, controls, hit regions, animations and reduced-motion behavior; no new settings. Extend shared regressions and screenshots rather than creating phase-specific suites.

- Character-art roadmap (Phase 53 onward): prioritize substantially richer actual object illustrations and expressive character motion, not only background decorations. Modern mobile devices may do more rendering work; evaluate real visual clarity and frame pacing. Preserve the existing drawing identities, previous effects, Persian labels, game rules, original control count/order, reduced motion and accessibility. Do not add settings or remove artwork for simplicity. After the owner confirms the current PR has merged, check the new main and implement the next roadmap phase in a separate PR. See docs/CHARACTER-ART-ROADMAP.md.
