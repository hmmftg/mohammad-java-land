# Design source: Mohammad-Java’s original notebook drawing

The privacy-cropped photograph in `original-drawing.png` is the visual source of truth. Coordinates below are approximate percentages of each notebook page’s visible drawing area, measured from the upper-left. The pages are photographed at an angle, so relative sizes and contours are approximate.

## Owner-approved interpretation

The previous implementation treated the upper notebook page as supplementary evidence only. The project owner has corrected that assumption: the upper page is the permanent action display, and the lower page contains the controls and map. Both appear in one playable scene. Tool activation in the lower panel immediately shows its distinct, short, harmless action in the upper panel. The upper page is not another level, navigable screen, or independent world.

The large lower-page green-white-red flag is Iran’s flag with its Allah emblem. The fictional opposing forces are identified by the owner as the United States and Israel. The map’s oblique striped banner is associated with the United States, and its small central star banner with Israel, based on the visible motifs. These two placements remain a visual inference from the drawing; flags are display-only and never action targets.

## Lower notebook page: controls and map

The lower-page composition remains: ten icons in their existing order, the drawn character and small symbols, the large Iranian flag, then the irregular map with four regions, flags, and its crosshair. The icon positions may be adjusted slightly to remove the existing overlap between the character and the first icon, while keeping them close and the row order unchanged.

| ID | Approximate position / relative size | Visual description | Possible purpose | Confidence | Minimal interaction |
|---|---|---|---|---|---|
| `tool-01` | Toolbar, x 3–11%, y 4–22%; narrow upright box | Tall box with a rounded loop/oval | Equipment/action symbol | Shape high; identity low | One immediate, repeatable halo action |
| `tool-02` | Toolbar, x 11–20%, y 4–22% | Tall box with a plus mark | Equipment/action symbol | Shape high; identity low | One immediate, repeatable converging-line action |
| `tool-03` | Toolbar, x 20–27%, y 4–22% | Slanted triangle with crossing strokes | Equipment/action symbol | Shape medium; identity low | One immediate, repeatable crossed-line action |
| `tool-04` | Toolbar, x 27–34%, y 4–22% | Slanted small rectangle with an inner shape | Equipment/action symbol | Shape medium; identity low | One immediate, repeatable rotating tile action |
| `tool-05` | Toolbar, x 34–45%, y 4–22% | Blocky body over a row of circles | Tracked cartoon vehicle-like object | Shape high; identity medium | One immediate, gentle rolling action |
| `tool-06` | Toolbar, x 45–55%, y 4–22% | Upright pointed form with small marks beside it | Rocket-like cartoon object | Shape high; identity medium | One immediate, upward-glide action |
| `tool-07` | Toolbar, x 55–65%, y 4–22% | Small square with a dark rounded mark | Equipment/action symbol | Shape high; identity low | One immediate, repeatable ripple action |
| `tool-08` | Toolbar, x 65–76%, y 4–22% | Broad arrow/aircraft-like silhouette with short strokes | Flying cartoon object is plausible | Shape high; identity medium-low | One immediate, gentle glide action |
| `tool-09` | Toolbar, x 76–86%, y 4–22% | Overlapping crossed lines | Equipment/action symbol | Shape high; identity low | One immediate, inward-folding lines action |
| `tool-10` | Toolbar, x 86–99%, y 4–22%; wider box | Long frame with a cross-like stroke and two small forms | Equipment/action symbol | Shape high; identity low | One immediate, repeatable light-sweep action |
| `character-lower` | Upper-left, x 0–16%, y 0–14% | Rounded figure with connected circles and dark dots | Character/doodle | Identity low | Preserve as a friendly static drawing; keep clear of `tool-01` |
| `left-figure` | Far left, x 1–9%, y 30–44% | Small box with a stick-like figure | Person or marker | Low | Preserve visually; no role inferred |
| `crosshatched-object` | Between toolbar and map, x 34–46%, y 24–42% | Tall rounded rectangle filled with diagonal strokes | Unclear object | Low | Preserve neutrally; no special action |
| `turn-mark` | Between toolbar and map, x 18–27%, y 43–52% | Open angular/chevron line | Direction mark or doodle | Low | Preserve as a drawing; not a control |
| `iran-flag` | Above map, x 57–89%, y 23–47% | Large green, white, and red horizontal bands with central mark | Iran’s flag, clarified by owner | High | Display only; gentle motion |
| `map-outline` | Lower half, x 2–99%, y 52–99% | Wide, irregular boundary with wavy lower edge | Map/play area | High | Fixed; never replaced by real geography |
| `territory-west-01` | Inside map, x 17–25%, y 70–79% | Small rounded region under a dark oblique mark | Territory | Medium | Selectable; selection alone does not act |
| `territory-west-02` | Inside map, x 25–34%, y 74–86% | Narrow irregular oval with interior lines | Territory | Medium | Selectable; selection alone does not act |
| `territory-center` | Inside map, x 37–56%, y 58–77% | Large organic region with several interior strokes and a small banner | Territory | High | Selectable; selection alone does not act |
| `territory-east` | Inside map, x 64–78%, y 61–76% | Smaller organic oval with interior strokes and a wavy banner | Territory | High | Selectable; selection alone does not act |
| `flag-west-small` | Map, x 17–20%, y 66–73% | Tiny dark flag-like rectangle on a short stem | Unidentified flag/object | Low | Preserve with neutral appearance; display only |
| `flag-west-oblique` | Above west-01, x 20–30%, y 59–71% | Slanted striped banner with a star-like mark | U.S. flag is the best visual match to owner’s clarification | Medium | Accurate local flag; display only |
| `flag-center` | Above center, x 37–46%, y 56–66% | Small striped banner with central star-like mark | Israel flag is the best visual match to owner’s clarification | Medium | Accurate local flag; display only |
| `flag-east` | Above east, x 63–72%, y 60–70% | Wavy, unmarked banner on a short stem | Unidentified flag/marker | Medium for banner; identity unknown | Keep neutral; display only |
| `map-left-stack` | Map left edge, x 1–7%, y 55–78% | Three small irregular outlined marks | Symbols or objects | Low | Preserve as neutral static marks |
| `map-west-dots` | West side, x 11–16%, y 67–78% | Two small marks | Symbols or objects | Low | Preserve as neutral static marks |
| `crosshair` | Lower-middle, x 41–48%, y 72–81% | Circle crossed by horizontal and vertical strokes | Selection marker | High | Move with the selected lower territory |
| `right-pencil-strokes` | Far right, x 90–99%, y 48–64% | Faint diagonal pencil marks | Possibly incidental | Very low | Exclude from the game |

### Equipment interpretation registry

All identities below are provisional interpretations of drawn shapes, not claims about real equipment. Each stays generic, colorful, symbolic, non-graphic, repeatable, and reversible at the state level. All ten tools share the same abstract result: the chosen game region becomes safe and remains safe. A new action never damages or targets a flag.

| ID | Preserved source shape | Corrected illustration | Persian accessible name | Confidence | Animation ID | Abstract result |
|---|---|---|---|---|---|---|
| `tool-01` | Upright box with oval | Rounded lens/ring device | `ابزار حلقه‌ای` | Low | `halo` | A soft ring surrounds the selected upper region |
| `tool-02` | Upright box with plus | Rounded cross-shaped marker | `ابزار نشانه‌گذار` | Low | `converge` | Four colored bars meet gently at the region |
| `tool-03` | Slanted shape with crossing strokes | Crossed ribbon/line symbol | `ابزار خط‌های متقاطع` | Low | `weave` | Two harmless diagonal lines weave across the region |
| `tool-04` | Slanted block with inner form | Rounded tilted tile | `ابزار قطعهٔ چرخان` | Low | `tile-roll` | One small tile turns and settles beside the region |
| `tool-05` | Block above round marks | Friendly generic tracked cartoon | `خودروی کارتونی` | Medium | `tracked-roll` | The existing-shape-inspired cartoon rolls past; a soft glow follows |
| `tool-06` | Upright pointed object | Rounded rocket-like cartoon, no model detail | `موشک کارتونی` | Medium | `rocket-rise` | A small shape glides upward with a colored trail, then fades |
| `tool-07` | Square with dark round mark | Square beacon with a round center | `نشانهٔ روشن` | Low | `dot-pulse` | A colored dot sends out gentle ripples |
| `tool-08` | Broad arrow/aircraft-like silhouette | Friendly generic glider silhouette | `هواپیمای کارتونی` | Medium-low | `glide` | A small glider crosses the region and exits |
| `tool-09` | Multiple crossing lines | Three crossed rounded strokes | `ابزار خط‌های پیوندی` | Low | `fold-in` | The existing abstract strokes move inward and fade |
| `tool-10` | Long frame and cross-like mark | Rounded frame with a moving light band | `ابزار نورانی` | Low | `light-sweep` | A narrow colored light passes over the region |

These interpretations may be corrected by the owner or original designer. Keep the drawn silhouette recognizable and the effect reversible if the identity changes.

## Upper notebook page: permanent action scene

The upper page is always visible above the lower panel. It supplies two game targets; it is neither a second level nor another map. Region and marker contours stay organic and hand-drawn. The small objects remain abstract and flags are never targets.

| ID | Approximate position / relative size | Visual description | Possible purpose | Confidence | Minimal interaction |
|---|---|---|---|---|---|
| `upper-large-outline` | Center-left, x 18–69%, y 24–70% | Large organic boundary with separated interior strokes | Main action region | High for shape; identity unknown | Display target; accepts abstract effects and can become safe |
| `upper-flag` | Upper-left, x 27–43%, y 8–25%; thin line drops toward outline | Small three-band banner with a central dark mark | Unidentified flag/marker | Medium for “flag”; identity unknown | Preserve neutral colors and mark; gentle motion only |
| `upper-right-oval` | Upper-right, x 68–96%, y 11–37% | Oval with crosshair-like interior strokes | Smaller action region/object | Medium for shape; identity unknown | Display target; accepts abstract effects and can become safe |
| `upper-angled-object` | Above/right of oval, x 62–76%, y 7–20% | Short pointed/angled object linked to the oval | Unclear object or marker | Low | Preserve shape; no independent control or weapon meaning |
| `upper-crosshair` | Lower-middle, x 43–53%, y 81–93% | Standalone circle with crossed strokes | Selection/action marker | High | May move temporarily to a region during an action, then return |
| `upper-character` | Lower-left edge, x 0–15%, y 72–100% | Rounded character/doodle similar to lower-page drawing | Character or doodle | Low | Preserve as a friendly visual drawing; no role inferred |
| `upper-edge-marks` | Far-right margin | Partial small marks across the page edge | Unclear marginal doodle | Very low | Do not reconstruct as game controls or objects |

## Action and state assumptions

1. Selecting a lower-map territory only moves the existing lower crosshair and records the choice. It does not activate a tool or change the region state.
2. Clicking, tapping, or keyboard-activating any one of the ten lower icons starts its unique short action immediately. There is no second click or confirmation control.
3. Selected west/center territories use `upper-large-outline`; the east territory uses `upper-right-oval`. With no selected territory, `territory-east` and `upper-right-oval` are the deterministic default target.
4. All tools share the child-safe result of making the mapped territory and upper region safe. Repeating a tool reruns its distinct effect and leaves the safe state intact; territory clicks never toggle it back.
5. At most one action may run at a time. Presses while it is active are ignored; no queue or persistent effect object is created.
6. Temporary animations and Persian status messages disappear automatically. Reduced-motion mode keeps the feedback and state update while shortening/disabling motion.
7. The lower character is moved a small amount to clear the first icon. The upper doodle remains in the upper panel because it is independently visible in that page’s drawing.
8. The upper flag is deliberately neutral. The child and owner have identified the lower tricolor as Iran but have not identified the upper banner.

## Flag geometry sources and asset status

All game flags are locally bundled in `public/assets/flags/`; runtime requests never leave the site. The flag drawings are constructed for this project from the following references; no runtime flag service or stock asset is used.

- Iran: [Iranian National Standard ISIRI 1, 2nd revision (2016), clauses 4-1 and 4-7](https://persian-computing.org/references/ISIRI/ISIRI-1.pdf) specifies the tricolor, red emblem, and 22 white Kufic inscriptions (11 on each inner border), along with the emblem construction. The locally included emblem geometry is adapted from [Emblem of Iran.svg on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Emblem_of_Iran.svg), which identifies its drawing as following ISIRI geometry and asserts public-domain status in Iran. No copy of the full Commons flag SVG is used. The emblem source also notes that restrictions on official insignia can exist independently of copyright; this project uses it only as the flag element requested by the owner.
- United States: [4 U.S.C. § 1](https://uscode.house.gov/uscode/title4/subtitleI/chapter1/section1) establishes thirteen alternating stripes. [Executive Order 10834, National Archives](https://www.archives.gov/federal-register/codification/executive-order/10834.html) specifies the star positions and flag proportions; its star layout is the 50-star design adopted in 1960.
- Israel: [The Flag and the Emblem, Israel Ministry of Foreign Affairs](https://www.gov.il/en/pages/the-flag-and-the-emblem) describes the 220-by-160 proportions, two blue stripes, and a six-pointed Star of David. The asset uses those proportions and the simple geometry shown there.

Flag assets are authored or assembled locally from public flag geometry, not reused stock illustrations. The game’s hand-drawn characters, territories, equipment shapes, and composition remain derived from the owner-supplied drawing. No additional flag identity is assigned to the upper, east, or small western banner.

## Evidence versus implementation assumptions

The outline, relative placements, four lower regions, ten ordered icons, flags, and marks are visual evidence. The two-panel presentation and immediate per-tool actions are owner-approved clarifications. The region-to-upper-target mapping, default east target, safe-state outcome, and tool animation meanings are implementation assumptions chosen to keep the game playable without adding buttons or new permanent objects. Low-confidence identities remain neutral and reversible.

## New drawing version

The owner supplied a second notebook photograph for a separate version of the game. The photograph also shows room surroundings and personal objects. It is not copied into the production site or repository. The drawing evidence is recorded here from visual inspection.

| ID | Page | Position / shape in drawing | Interpretation | Interaction |
|---|---|---|---|---|
| `new-water` | Upper | Cup or glass at left | Karbala soil water, clarified by owner | Select as special item; temporary «الله‌اکبر» bubble and all-gun sequence |
| `new-soil` | Upper | Small dish-like form near center | Karbala soil/dust, clarified by owner | Select as special item; temporary «یا علی» bubble and all-gun sequence |
| `new-shrine-box` | Upper | Box with shrine image at right | Holy box with Imam Hussein shrine picture, clarified by owner | Select as special item; temporary «یا حسین» bubble and all-gun sequence |
| `new-ship` | Lower | Large ship occupying upper portion | Main ship, clarified by owner | Remains in place and gives a brief animation when a gun fires |
| `new-gun-1..3` | Lower page, arranged in a row above the ship | Three selectable gun controls, clarified by owner | Gun controls | Each animates the ship and starts a harmless, symbolic effect from its paired Iranian origin |
| `new-aircraft` | Lower | Three small drawn equipment silhouettes | Quadcopter, Shahed-style drone, hypersonic missile, clarified by owner | Abstract, non-graphic motifs in corresponding gun animations |
| `new-family-row` | Lower | Line of eight stick figures inside a long outlined street | People helping Iran with their families, clarified by owner | Walk together during use of any special item |
| `new-locations` | Lower | Seven irregular map areas with banners | Left to right: U.S., U.S., Israel, Israel, Iran, Iran, Iran, clarified by owner | Four opposing locations selectable up to a limit of three; Iranian locations are gun origins |

The four opposing marker shapes are selected independently of their flags. Selecting a fourth keeps the current three and gives temporary Persian feedback. The three Iranian locations are not selectable. Gun buttons pair top-to-bottom with the three Iranian origins from left to right. A normal gun animation starts at its paired origin and briefly lights each selected marker. Special items make the family walk, show the assigned Persian phrase, and animate all guns together. With no selected locations, ship and family effects still play while map markers remain unchanged. These effects are symbolic and do not show damage or casualties.

Projectile motifs now visibly leave their paired origin, follow a curved route whose height and travel time vary by motif and distance, rotate along the route, and leave a faint, short-lived trail. A single temporary glow marks each selected location after its incoming shots arrive. The motion is an illustrative animation, not a ballistic simulation or guidance model; it adds no damage, impact debris, or flag-based response.

The second drawing is a new version opened from a Persian link on the existing game and has a return link to that game. The starting view remains the existing Phase 2 game. The page architecture is an implementation choice; both versions are separate static pages under the same GitHub Pages prefix. Illustrated shrine details are a simple local cartoon interpretation, not a copy of an external image.

## Phase 3 presentation clarification

The owner requested a drastic 2D UI/UX upgrade. Presentation-only changes include locally authored shading, richer colors, character illustrations, native wrappers for the existing tools, compact unused panel margins, and two rows of five original tools on narrow phones with unchanged order. No new object identity or game outcome is inferred. See [UI-UX-PHASE-3.md](UI-UX-PHASE-3.md).


## Phase 4
Existing provisional equipment and flag identities remain unchanged. Living illustrations use only decorative shading and motion inside original objects. See [DESIGNER-SPECIFICATION.md](DESIGNER-SPECIFICATION.md) for outstanding confirmations.


## Third drawing
See [THIRD-DRAWING.md](THIRD-DRAWING.md) for the separate source interpretation and provisional interactions.


## Phase 7 presentation exception
Owner requested a separate collection screen and richer shared 2D presentation across all three games. Existing routes, drawing geometry, element identity, gameplay and flags stay unchanged. Collection previews are schematic artwork; original drawings remain authoritative. No new in-game mechanics or objects are authorized.

## Phase 38 — playful presentation

The owner emphasizes a children's game with attraction through animation, detail and UI/UX rather than additional switches. The sun face is a reversible illustrative expression applied to the already-existing illustrated sun, not a new character, control or gameplay object. Leaf highlights and dew elaborate the existing illustrated sprout; eye highlights and rotating inner snow-crystal details elaborate the existing penguin environment. The scrapbook ribbon and dotted paper are decorative card treatments, not game objects. These presentation interpretations do not assert new evidence in the source drawings.

## Phase 39 — cheerful character and paper detail

Reversible presentation-only interpretations on existing artwork: pastel butterfly wing markings, painted hull trim, family eye highlights and a decorative scarf pin. Four small paper stars emphasize selection of existing upper workshop objects. They do not signify a score, victory, target, or completed action. The existing gallery buttons receive a paper-sticker finish. No additional settings, actors, routes or game outcomes.

## Phase 41 — living picture edition

The original sea-picture board remains unchanged. Four small paper-like reflections near the existing water and soil cards and three water highlights inside the ship area are reversible decorative interpretations, not new objects or interactions. The existing family hearts receive gentle color and motion; existing feedback gets a softer picture-book surface. The original ten hit regions and outcomes remain authoritative.

## Phase 42 — characterful scenery

The four existing illustrated cottages receive small curtains and flower boxes as reversible decorative detail inside their original local coordinates. Existing maritime smoke and wake receive pale brush-stroke highlights. The penguin's original head, eyes, cheeks and beak gently tilt together around the neck; the scarf and body remain in place. These are presentation interpretations, not new objects, identities or mechanics. No visual effect is tied to conflict outcomes.

## Phase 49 — living drawing-book entrance

The original gallery previews and notebook emblem remain intact. Three small chapter stamps reuse the existing meadow, water and penguin-snow visual themes, with decorative notebook page stitching and two pastel sparkles. Entrance motion is short-lived; existing card focus and touch feedback gain a local stamp animation. The seven original links, Persian text, generated cover artwork and script-free navigation are unchanged. No new game objects, settings or controls.

## Phase 48 — living landscape

The owner explicitly requests richer animations and details without removing existing artwork for simplicity. Existing first-edition tree canopies receive small painted leaf highlights, the two original boat sails flex gently around their mast, the three existing portholes receive reflections, and the original dock and buoy gain brass pin heads and local water ripples. All original scenery paths remain present. These additions are reversible visual interpretations of existing scenery, not new objects or interactions. Existing panels receive subtle raised paper shading.

## Phase 47 — maritime storybook

The seven existing cabin panes receive small pastel curtains; three existing shore birds retain their original marks and placement while their wings gently flap. The eight family figures have staggered idle gestures independent of actions; the original walking sequence remains unchanged. The three original illustrated cards receive differentiated pastel paper colors. These are reversible decorative interpretations, not new objects or interactions.

## Phase 45 — first illustrated edition motion

The owner explicitly requests replacing the first new edition's straight sliding animation with a curved, rotating cartoon movement. This is a purely artistic two-dimensional SVG tween: the original artwork, endpoints, duration, selection behavior and game results remain unchanged. Directional drawings turn with the decorative curve; flags and rotor illustrations remain upright. The tool-card outline reinforces selection without changing geometry. No physical weapon model, targeting change, new objects or rewards are introduced.

## Phase 43 — cartoon motion choreography

The owner requests richer animations such as arcing, rotating motion rather than simple translation. A paper toy in the existing picture edition performs a short illustrative swoop strictly within its original tool card; the curve is hand-authored and has no physical or targeting meaning. The three existing meadow butterflies make small local looping movements with banking and independent wing motion. Selected picture controls receive a stitched outline. These are reversible visual interpretations, not new gameplay objects or outcomes; existing map interactions are unchanged.

## Phase 44 — playful paper particles

Warm pastel paper confetti follows the existing non-physical toy demonstration inside its own picture card. These are stylized decorative stars, not simulated fire or exhaust, and are unrelated to any map or action outcome. Six small frost-dust marks elaborate the original penguin's snowy surroundings. Bubble and steam paint and feedback shading elaborate existing elements without changes to identities, timing or controls.

## Phase 46 — living workshop

Six miniature bubbles elaborate the existing two illustrated glass jars; pastel curtains and two small reflections elaborate the existing framed window. The existing penguin flippers wave at different times around their original pivots. These are reversible decorative interpretations of the existing artwork. The original game objects, routes, hit regions, outcomes and controller timing remain unchanged.

## Phase 52 — immersive workshop

The owner requests a substantial increase in visual quality and authorizes additional rendering work for modern phones. The workshop uses a luminous, layered paper theater with a larger mobile two-column card layout and three bounded atmospheric canvas surfaces. Each original SVG, illustration, ornament, interaction, Persian label and control remains present, in its existing order. The 144 decorative motes and slow colored ribbons are independent of game state and outcomes; the canvases are pointer-inert and pause automatically when hidden or when existing ambient/reduced-motion preferences require it. No additional settings or game mechanics.

## Phase 50 — corrected Persian designer name and living picture details

The owner specifies the exact Persian name محمدجواد. Use this spelling in all current game titles, headings, credit and accessible labels, as well as canonical HTML templates and the README. Preserve existing repository and published URL identifiers. The existing picture edition receives three additional local paper wave marks, three miniature leaf marks and three pastel hearts for direct water, soil and family interactions, respectively. All existing artwork, animations and hit regions remain unchanged. No new settings or game mechanics.

## Phase 51 — characterful toy workshop

The original penguin's cream belly breathes softly in an isolated local group with subtle feather texture. Its original head, scarf, flippers, feet and silhouette remain unchanged; the golden feet gain small painted highlights. Seven existing workshop people receive tiny eye reflections inside their original blinking groups, and miniature stitching and illuminated pocket details on their existing clothes. The water jars, window and family labels receive differentiated pastel paper treatments. These are additive decorative interpretations, with no new objects, interactions, rewards or game mechanics.

## Phase 53 — layered character painting

The owner requests a drastic increase in the details of humans and animals. The seven original workshop people receive distinct hair and clothing paint profiles, layered eyes, eyebrows, face modeling, tailored fabric, detailed mitten hands and shoes. The existing penguin receives layered blue-gray feathers, warm belly shading, larger expressive iris layers, beak shading, woven scarf details, flipper feathers and toe lines. The original underlying artwork and previous independent animations are retained. The two existing human-focused panels span the mobile grid to make the details visible, without changing their order or adding controls.

## Phase 54 — Maritime characters
Eight differentiated family figures retain the original silhouettes and placement, with richer painted faces and clothing, independently animated textile and hair highlights and detailed cuffs and shoes. Original sizes are enlarged 12% about the foot line. Three existing shore birds gain shaded bodies and layered feathered wings within their original decorative groups. No new gameplay or settings.

## Phase 55 — Painted living landscape
The three existing butterflies gain individual wing palettes, veins, patterned wing cells, expressive eyes and body markings, retaining their original motion and jewel highlights. The sun receives twelve softly rotating rays and layered facial shading. Each of the 21 trees gains nine painted foliage accents and bark lines; each of the nine existing meadow flowers gains five petal lobes, stamens, leaves and dew. Both original clouds receive dimensional paint. These additions elaborate the original living scenery without changing the map, game objects, controls or settings.

## Phase 56 — Workshop material painting
Seven original object illustrations gain dimensional cartoon glass and liquid highlights, wood grain, miniature window scenery, metallic bevels, enamel and ceramic detailing. Existing abstract objects remain abstract; no functional reinterpretation. Original outlines, moving parts, existing effects, character art and all controls remain intact. Added art is pointer-inert and cloned with the original panel artwork. No new mechanics or settings.

## Phase 57 — Maritime material depth
The existing ship receives seven furnished cabin-window illustrations, six layered portholes, dimensional hull paneling and wooden deck grain. Water and soil cards receive layered material paint and the existing decorative water strip gains thirteen ribbons. The picture edition preserves its original bitmap and controls with ten small translucent ambient highlights. No new gameplay objects or settings.

## Phase 58 — Premium storybook gallery
The original three reproducible vector covers retain their game-source illustrations and receive an additive painting pass. Larger mobile covers, illuminated display frames, decorative header stars and cover motes create a unified storybook entrance. The four illustrated editions share chapter-colored navigation without altering original labels, controls, routes, or classic layouts. No new settings or runtime scripts.

## Phase 59 — Visual quality and measured rendering
Reviewed the ten Phase 58 screenshots and retained all previous art and layouts. Existing static screenshot capture now covers four viewport sizes; the workshop canvas uses bounded transparent gradient fills and correct backing-buffer resizing even for offscreen reduced-motion captures. New development-only diagnostics are not game controls. No visual detail, particle count, or game functionality is removed.

## Phase 60 — Penguin winter diorama
The original penguin becomes a full-width painted winter scene, with six snowy evergreen trees, four crystal clusters, two mountain layers, a moon, an aurora, twenty-four drifting snow motes, and additional plumage highlights. Existing ice, frost dust, snow crystals, original character geometry and animation rig remain. Initial workshop card rows reserve their final dimensions before the module initializes. This is additive scenery and presentation, not a new game object or control.

## Phase 61 — Coastal storybook
Add three illustrated sky birds, individually painted cottage roof tiles, door carving and window accents, lighthouse glass and masonry, harbour wood highlights and eighteen local sea-foam ribbons. Preserve every original scenic placement, motion rig and gameplay object. Richer framing of the existing results panel. Winter-only decorative motion freezes outside the viewport and resumes on return; the original penguin and gameplay motion remain independent.

## Phase 62 — Family seaside promenade
A layered illustrated seaside setting behind the eight original figures, with hills, reflected water, textured paving, rail, lanterns and flowers. Additional embroidery and hair accents use the existing character groups. All added scenery is decorative and pointer-inert; existing character placements, scales, limb pivots, map, street, ship and controls remain intact. No new game state or settings.

## Phase 63 — Traveling workshop illustration
Owner-requested presentation change: reuse the selected object SVG and the existing lower-card reaction in a pointer-inert illustrated stage whenever the source center is offscreen. Return the same reaction to the original upper panel when its source is visible. No new controls, timing, outcome, object identity, or artwork removal. Seven existing people receive individualized embroidery and small facial paint contours; the narrow window remains a window, not an additional invented person. Compact the illustrated workshop's mobile heading while retaining its decorations and Persian text.

Phase 63 review: the stage belongs only to the lower page, in a reserved layout track rather than a fixed overlay. The lower card grid scrolls independently; short landscape uses a side rail. The default pilot is the idle preview without a selection. The effect container returns home at cleanup and realigns after resize; the original 880/180ms controller and Persian live status remain authoritative.

## Phase 64 — Six human facial expressions
The existing seven workshop figures receive six gentle, reversible facial poses, using local eyebrow and mouth paint inside their original head contours. The original smile and eyebrow geometry is preserved in the smile pose; blinking eyes, hair, head nods, clothes, placement and limb pivots remain intact. Existing selection and harmless card reactions determine the curious and delighted poses. Idle expressions are decorative and pause offscreen or with existing ambient pause; reduced motion uses static poses. No new figures, identities, dialogue, controls, outcomes or settings. The penguin and traveling-stage layout are unchanged.

Phase 64 continuation: the framed-figure child and boat child receive coordinated local gaze, head tilt and foot-anchored posture without altering their outer transforms, prior artwork or controls. The separate narrow window has no human figure; do not invent one. Two existing adjacent promenade family members exchange a glance and wave within existing local groups. Static reaction poses mask idle animation without restarting its clock. Existing ambient pause, reduced motion and walking behavior remain authoritative.

## Phase 65 — Living penguin and wildlife
The existing penguin receives six gentle decorative behavior beats: calm breathing, watching snow, greeting, chilly shiver, delighted stretch and sleepy rest. Keep original winter scene, shadow, silhouette, paint, scarf, head and limb pivots. New local motion layers compose with original animations, not gameplay. The three existing butterflies and three maritime seabirds receive small staggered blinks inside their original faces. No new species, figures, controls, dialogue, outcomes or settings; ambient pause, visibility and OS reduced-motion preferences remain authoritative.

Phase 65 completion: the existing snowy penguin scene includes a small flake caught on its original flipper, preceded by the gaze. The delighted beat adds an alternating-foot miniature waddle with scarf follow-through. The original foot paths are separated only at their existing subpath boundary, keeping stroke geometry and paint. The shadow, diorama, original six beats and existing motions remain. The existing butterfly wing fold and seabird wingbeat gain brief held-open settle and glide intervals. No flight-path, game-object, input, control, label, timing or settings changes.

## Phase 66 — Initial-viewport maritime family
Owner-approved roadmap presentation refinement: display the same eight original painted family figures and promenade in a decorative opening panorama, not a second game scene or new actors. On narrow portrait phones, two adjacent crops preserve left-to-right order across two four-person rows; the original single row remains intact in the lower notebook. Reuse source SVG groups, reserve layout before script load, and keep preview pointer-inert and hidden from assistive technology (original accessible controls unchanged). A small water-light ribbon anticipates the existing family glance/wave exchange; preserve original shore, boardwalk, rail, lanterns and flowers, motion preferences, map and all control coordinates. No new controls, settings, outcomes or dialogue.

Phase 66 opening review: retain complete figure crops and original lower scene. Compact only short narrow portrait heading and section spacing, keeping Persian labels and existing navigation targets. Opening SVG references must visibly animate the tide/glance/wave and freeze with the existing ambient toggle; no separate controls, timers, actors or alternate controller. Capture the normal-speed opening and paused state in the maintained visual suite.

## Phase 67 — Readable workshop interaction
Owner reports unclear flow and destination in Game 3. Keep the existing harmless interaction assumption: pick an upper destination (pilot default), then tap an existing lower frame to display its art at that destination. Label the destination visibly, clarify the Persian guidance, and use the existing reserved traveling stage to show the named lower source, directional connector and upper destination. Retain the completed source/destination pair until another selection or action, without retaining effects or adding a timer. Landscape side rail uses vertical flow. Preserve original art, controller, timing, outcome, focus order and all controls; improve paper surface and selection contrast only. No added targets, controls, projectile paths or settings.

The flow preview retains the selected lower frame artwork via an SVG reference; the original single effect plays over the destination thumbnail when traveling. No duplicate game control or effect.

## Phase 68 — Living picture edition
Keep the original picture intact. Add a bounded, decorative sequence of water, soil, shrine and sea highlights inside the existing printed regions, using the existing 1000x750 board coordinates. All new paint is pointer-inert and does not change hit geometry, existing artwork, game timing, outcomes or the existing ten controls. Freeze only ambient decoration offscreen, when hidden or when the existing tab-local preference is paused; preserve OS reduced motion and immediate direct interaction. No extra settings or runtime assets. Add stronger contrast on the existing selection and active state.

## Phase 69 — Unified illustrated HUD
Use a common decorative status palette on the existing illustrated feedback, guidance and activity surfaces, with distinct ready, active and resolving paint. The third drawing's existing harmless completion display also uses its own calm completed paper state. Retain all chapter themes, original instructions, navigation, layout, illustrations, selection semantics and action timing. No new controls, targeting cues, game mechanics, timers, status announcements or settings. Classic editions remain unchanged.

## Phase 70 — Rendering efficiency
Keep every illustration, particle, control and animation. Paint only the viewport-intersecting portion of an animated workshop atmosphere surface, with backing-pixel guard; retain original canvas allocation, colors, radii, seeds, clock and full-paint static/resize behavior. Do not update idle traveling-stage geometry for scroll-only events; preserve immediate in-flight handoff and original controller. Recover payload space through comment compaction only, not artwork or feature removal. Compare actual clear coverage and existing frame diagnostics; no new settings or game state.

## Phase 71 — Notebook entrances
Use a brief decorative paper-light sweep on the existing current chapter/edition tabs and a narrow heading ribbon, never a full-screen overlay or movement of a game surface. All text, input geometry, native links, history, controllers and original art remain. Existing ambient pause and OS reduced motion suppress the entrance; cancellation never delays input or restarts an entrance on resume. Picture edition shares the treatment. Gallery cover sheen is local to deliberate pointer/keyboard interaction, with reduced-motion support and no new script or controls. Classic editions are unchanged.

Phase 71 continuation: illuminate the existing paper margins with paired miniature chapter illustrations, using botanical, maritime and winter motifs and folded-paper/shell picture margins. Draw local ink, settle the small decorative art, and stagger a tiny sparkle. Keep static detailed paint under reduced motion or ambient pause. Add a bounded current-tab edge light and traveling cover sheen over the existing gallery glaze; no change to links, hit regions, gameplay, artwork identities or layout. All decorative entrance motion is finite and uses native SVG/CSS, no additional controls or assets.
