# Phase 9 — workflow repairs and living 2D illustrations

Base: `30e41680e5361964c91a122109e15bee97a4d00b`. Phase 8 was already merged despite the reported keyboard failure (68/69 behavior tests passed; all 7 release tests passed). The previous merged coordinate-fix run also failed at Pages artifact lookup after successful upload.

## Keyboard
Chromium 132+ may make scroll containers with no focusable descendants sequentially focusable. The guide added in Phase 8 uses overflow:auto. Remove scrolling from static guide and explicitly exclude guide/status from Tab order via tabindex=-1; leave content and live announcements intact. Existing keyboard regression is unchanged; add real Tab-order assertions on all three routes at 320px. Verify no guidance text clips.

Reference: https://developer.chrome.com/blog/keyboard-focusable-scrollers

## Pages
Keep the existing per-run-attempt artifact name. Use upload-pages-artifact's artifact_id output and the run artifact list REST endpoint with Actions read permission to wait for the exact non-expired artifact ID/name. Bounded polling (12 checks, 5-second intervals, 10-second request timeout), reject ambiguity, fail fast for permission errors, retain production manifest verification. Unit tests cover eventual visibility, wrong IDs, expired entries, duplicates, transient errors and bounded failure. The deploy action uses a different internal listing service, so this is a readiness mitigation, not a guarantee of upstream availability. No new deployment is created by the poll.

References: https://github.com/actions/deploy-pages/issues/451 and https://docs.github.com/en/rest/actions/artifacts

## 2D artwork
- Game 1: ten existing icons gain small engraved lines, reflections and colored highlights, wheel-spoke detail on the cartoon vehicle. Exact art shared with flight preview. Local light/part animation never changes flight or target placement.
- Game 2: water bubbles, soil grains, gold decoration, six ship portholes, shirt seams/buttons and existing control status lights. No new gun mechanics, changes to flight paths, origins, targets or family counts.
- Game 3: ring highlights, shrine and container details, pilot propeller, clock-hand-like local shape, individual wheel spokes, four-branch ornaments and character arm movement. Existing panel actions and their timings remain unchanged.
- CSS motion limited to existing active states/short-lived clones and reduced-motion fallback. No new runtime dependencies, extra interactive elements, or original private photographs.

## Review
Static code checks and new regression tests are included. CI captures 12 additional detail/active screenshots; inspect them rather than treating capture as approval. Full repository execution and production deployment require GitHub CI; no physical-device approval claimed.
