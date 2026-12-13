# Character-art roadmap — سرزمین محمدجواد

Owner direction: make this a premium, expressive children's picture book. Increase actual object detail, material depth, animation quality and mobile readability. Do not add optional switches, remove existing detail, or change game rules. Every phase gets its own PR, based on the latest merged main. When the owner confirms a merge, check GitHub and continue the next unfinished phase; do not merge on the owner's behalf.

| Phase | Scope | Deliverables |
|---|---|---|
| 53 | Workshop characters and penguin | Seven individual human paint profiles, layered eyes and facial features, textiles, hands and footwear; penguin feather, beak, eye and scarf painting; full-width human-focused mobile cards. |
| 54 | Maritime family and seabirds | Eight differentiated character portraits and costumes, detailed limbs and fabric, multi-layer bird feathers and natural decorative motion; larger readable artwork. |
| 55 | First-game living scenery | Expressive butterflies, animated sun and other existing living scenery; richer natural silhouettes, layered vegetation and close-readable illustrative details. |
| 56 | Nonliving workshop objects | Painted glass refraction, liquid layers, carved wood, interior window scenery, rounded material edges, fabric and decorative trim on existing harmless objects. |
| 57 | Maritime and picture-book objects | Rich boat cabin interiors, layered noninteractive water scenery, glass and wood details, tactile surfaces; preserve existing image and controls. |
| 58 | Gallery and cross-edition visual refinement | Cohesive richer cover imagery, responsive typography and presentation; existing links and static functionality retained. |
| 59 | Visual quality and phone performance | Actual screenshot inspection at 320/390/768/1280, device frame pacing and interaction responsiveness, memory and release budget checks; refine measured bottlenecks without arbitrarily simplifying artwork. |

## Phase 53 implementation
Use the existing native SVG coordinates and global gradient definitions. A new character-art module adds layers to the original faces, limb pivots, shirt art and penguin local groups without new game state. Seven paint profiles distinguish the existing seven figures. Each existing character retains original hair silhouette, blinking pupils and highlights, clothes, stitches and movement. The penguin retains original body, head, flippers, scarf, pin, belly and all prior motion and ice details. New hair, cloth and crest paint has independent opacity motion with existing ambient pause and OS reduced-motion behavior. Existing clone parity is tested. The figure and family panels occupy both columns on phones, intentionally increasing their size and page height.

## Phase 54 implementation
Eight individual maritime portraits use layered face paint, colored irises, hairstyles, skin shading, textiles, cuffs and shoes. The original pupils, limbs, outfit details and positions remain; the figures are enlarged by 12% about their foot line. Three seabirds gain shaded bodies, beaks, eyes and feathered wings in their existing decorative motion groups. The original walking animations and existing pause/reduced-motion behavior remain. PR verification and actual visual review are pending.

## Phase 55 implementation
Three individual butterfly paint profiles retain the original wing folds, jewels and swooping motion and add colored wing cells, veins, eyes and body segments. The existing sun gains a rotating twelve-ray corona and expressive painted face; all 21 existing trees receive nine painted foliage clusters apiece and bark details. Nine flowers receive layered petal paint, stamens, leaves and dew; the two original clouds gain soft shaded layers. All additions are local, decorative and pointer-inert. Existing positions, scenery counts, gameplay, control geometry and settings are unchanged. CI and actual visual review pending.

## Phase 56 implementation
Seven existing workshop object illustrations gain painted material depth: the two jars receive layered liquid surfaces, glass highlights and carved lids; the window and framed figure gain miniature scenery behind the original crossbars and carved frame edges; the round object and ring gain beveled metal/enamel surfaces, inset ornament and glass highlights; the abstract block and tile gain decorative inlay and faceted material shading. Twelve shared paint servers keep exact clone parity without IDs inside individual objects. Local material glows and liquid light motion reuse existing ambient and reduced-motion behavior. No new game state, objects, settings or timing changes. CI and actual visual review pending.

## Phase 57 implementation
Seven existing ship cabin windows gain miniature furnished interiors behind the original crossbars, panes and curtains. Six portholes gain dimensional glass, reflected color and brass rivet accents; the original hull and deck receive layered paneling, wood grain and surface highlights. The water and soil cards gain glass/liquid depth, ceramic trim and leaf veins. Thirteen local animated water ribbons enrich the existing water strip. The picture edition keeps the original bitmap and hit regions unchanged, with four translucent glass marks and six water ribbons in its existing ambient layer. All motion is decorative and respects reduced motion and the vector edition's existing ambient pause. No game state, rules, settings or timing changes. CI and actual visual review pending.

## Phase 58 implementation
Reproducible SVG covers receive a deterministic paint pass while preserving the original game artwork: expressive sun, reflected water, seven furnished cabin-window accents, six illuminated toy displays, richer penguin and jar details. A layered paper entrance adds ten animated header stars and eighteen decorative cover motes with bounded CSS animation, zero JavaScript. Full-width mobile covers and larger title typography improve readability; illustrated editions share chapter-colored navigation tabs. Original seven gallery links, labels, controls and classic layouts remain. Existing reduced-motion behavior preserved. CI and actual visual review pending.

## Phase 59 implementation
Reviewed the ten actual desktop/mobile screenshots from Phase 58's successful CI (run 49091419566, head 504e0624bd5bf19149a51ae7d0c5a3626467e4fd). Expanded the maintained screenshot matrix to 320/390/768/1280 CSS widths. Added a serial Chromium diagnostic matrix across the gallery and four illustrated editions, with RAF intervals, LCP, CLS, long tasks, real input round trip, JS heap, DOM/SVG counts, canvas backing bytes, resource transfer, error and overflow checks. Timing metrics are diagnostic rather than unstable hard thresholds. A downloadable JSON/Markdown report and Actions summary are produced for visual PRs. Improved workshop canvas allocation after offscreen resize and bounded transparent gradient painting, retaining 144 particles, original visual layers, DPR cap, and controls. Physical-phone performance and the first diagnostic run still need verification. PR 58 was green but not yet reported merged when this branch was created; Phase 59 includes its exact head and targets main, without merging it for the owner.

## Gate
Run existing release and fast visual tests; extend current count, animation, route isolation, mobile geometry and clone parity assertions. Inspect current screenshots and actual device performance before describing quality or FPS as verified. No new dependencies, runtime network requests, controls, game objects, settings or separate test suite.

## Continuation after the initial roadmap: Phase 60
Phase 59 merged with green CI (run 49092057433). All 20 diagnostic combinations completed: estimated RAF cadence 59.02–60.01 Hz on the Chromium CI host, no sampled intervals above 33.34 ms. Desktop CLS was 0.27 (first) and 0.38 (third); mobile and small-mobile values were 0.00 in this run. These are emulated browser measurements, not physical-device results. Phase 60 chooses the workshop as the first follow-up: enlarge the existing penguin into a full-width winter diorama, add painted mountain layers, snow-covered fir trees, crystals, aurora, snowfall and feather highlights, and reserve initial grid geometry before the module runs. Preserve previous detail, interaction rules and settings. Compare Phase 60 diagnostics with the same baseline; no measured reduction is claimed before CI.

## Phase 61 — Coastal storybook and measured rendering follow-up
Phase 60 merged with green CI (49094620943). Its complete 20-combination report measured desktop workshop CLS 0.04 (previous 0.38) and first-edition CLS 0.02 (previous 0.27). Mobile workshop RAF cadence was 60.01 Hz; desktop 51.43 Hz and tablet 42.86 Hz, with 7 and 11 sampled intervals over 33.34ms respectively. These are emulated CI results, not physical-device FPS. This phase paints richer existing coastal birds, cottage roofs and doors, lighthouse glass and masonry, wood grain and sea foam. Freeze the 27 winter-only decorative animation instances while the penguin card is out of the viewport, preserving all artwork, original character motions and visible animation. Measure the effect in the same CI matrix; no speedup claimed before validation.

## Phase 62 — Maritime family promenade
PR #62 corrected the post-merge fast test timeout; fix CI 49097717130 and main run 49103346046 succeeded. Phase 62 enriches the existing eight-character maritime row with a fixed, layered seaside promenade: distant hills, sea highlights, boardwalk paving, wooden rail, four decorative lanterns and seven painted flower planters. Eight individual clothing and hair accents elaborate the earlier portraits without moving their local pivots. New water, lantern and flower motion obeys the existing ambient pause and OS reduced-motion behavior. Original foreground shore, ship, street, family row, map and all control geometry remain intact. CI and actual visual review pending.

## Revised roadmap — Phases 63–72
Phase 63 prioritizes visibility of workshop reactions alongside expressive individual artwork. The first implementation adds an automatic traveling stage, preserves the single controller effect and timing, compacts the small-phone heading, and paints seven additional individual clothing and face accents. The Phase 62 public tree was 1,425,930 bytes; 74,070 bytes remained under the 1.5 MB guardrail. Keep that guardrail for this incremental change, add per-route decoded first-load measurements and conservative route ceilings, and reconsider the package ceiling using measured route data before larger artwork additions. CI and manual review are pending.

- 64: coordinated character expression rig (six readable expressions).
- 65: six penguin behavioral sequences and living wildlife.
- 66: initial-viewport maritime family and coordinated environment.
- 67: materials, landscape composition, selection feedback.
- 68: living picture edition and environmental discoveries.
- 69: illustrated HUD across editions, portrait/landscape/tablet composition.
- 70: measured GPU and asset architecture experiments.
- 71: animated notebook previews and page transitions.
- 72: historical regression, physical Android/iOS sustained testing and supervised child usability review.

Preserve all seven editions, original artwork and control geometry, Persian typography, reduced motion and current gameplay. No new settings. Diagnostic targets (not verified): stable 60 Hz cadence, P95 <=20 ms, P99 <=33.4 ms, visible touch feedback P95 <75 ms, CLS <0.1, twenty-minute sustained physical-device sessions.

### Phase 63 review correction
The lower notebook now reserves a dedicated stage track beside an independently scrollable card grid (side rail on short landscape). The default pilot preview occupies the idle slot. No overlay or new focus target; the original live status is the sole announcement. Keep the effect at home when idle and re-align its center on every relevant resize/layout observation; native state-preserving moves and a timeline-origin fallback retain one controller deadline. Add real touch, keyboard focus, first/last frame and timed handoff coverage plus matched idle/active screenshots. Physical-device review remains pending.

## Phase 64 — coordinated workshop human expressions
Phase 63 merged at 1fb34a6d70a3ed11ca73696924f5ed91863c64ae after exact-head CI run 49119351489 succeeded. The seven existing workshop humans receive six local facial poses (smile, curiosity, delight, surprise, thoughtfulness and giggle) with profile-staggered idle cycles, the existing selected state showing curiosity and the existing action state showing delight. Original smile/brow paths are retained in the smile pose; previous eye glints, nod, blink, textiles, limbs and paint remain. Only the new idle expression cycle pauses for offscreen or ambient-paused cards; OS reduced motion retains a static smile and immediate action expression. No controller timers, new controls, geometry changes or external assets. Existing clone parity and release budget gates remain. Matched family smile/delight captures at 320/390 are added to the maintained current screenshot suite. Additional miniature environment composition from the longer Phase 63B ambition remains a future art pass; Phase 64 is scoped to the expression rig. CI and visual/device review pending.
