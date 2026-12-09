# Game 1 — symbolic item coordinate correction

## Verified source defect
The old outer action group used the class `effect-${tool.animation}`. For converge and weave this matched the animated child selectors, so CSS could override the SVG target translation. The old alignment test inspected `transform.baseVal`, which does not include CSS animation transforms. Several other inner effects translated away from their target rather than ending at it.

## Corrected rendering
- Fixed outer group owns the selected upper target coordinates; kind classes are distinct from child animation classes.
- The already existing tool art moves in a nested SVG group. The clicked toolbar item's center is converted through the upper scene screen matrix and projected into the lower edge of the clipped upper panel. The toolbar itself is outside that panel, so the visible start is a projection, not a literal launch from the button.
- Arrival snaps to the local origin of the destination group before the existing resolving state. Arrival art fades at that point, with no tool-dependent translation. All timing, selection, safe-region outcomes and two-upper-region mapping remain unchanged.
- Reduced motion places the artwork directly at the destination. Navigation/visibility cleanup cancels the frame callback.

## Verification
Tests read actual SVG screen matrices and check beginning, intermediate movement and arrival at the selected marker for all ten tools and four lower selections, plus the default and reduced-motion behavior. Full Chromium execution is performed in CI; static syntax verification alone is not a browser result. No changes to Games 2 and 3.
