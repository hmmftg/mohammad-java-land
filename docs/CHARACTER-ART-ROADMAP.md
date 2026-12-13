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

## Gate
Run existing release and fast visual tests; extend current count, animation, route isolation, mobile geometry and clone parity assertions. Inspect current screenshots and actual device performance before describing quality or FPS as verified. No new dependencies, runtime network requests, controls, game objects, settings or separate test suite.
