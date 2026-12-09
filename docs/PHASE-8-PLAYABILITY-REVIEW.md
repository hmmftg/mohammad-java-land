# Phase 8 — Playability and notebook polish

Baseline: `28a76203a2596e94de6f81055e976b38d6058b81`. [Main workflow 48297282950](https://github.com/hmmftg/mohammad-java-land/actions/runs/48297282950) passed 7 release tests, 65 behavioral tests and 5 screenshot tests. Pages publishing failed during uploaded artifact lookup; this is separate from the passing browser job and is not changed in this UI PR.

## Design decisions
- Persistent, contextual Persian instructions use the previously reserved header space when status feedback is absent. Existing live regions and feedback text/timers remain untouched. Selected-state hints derive from existing aria-pressed attributes; no second state store.
- Add short visible Persian labels to ten first-game controls and three second-game controls while retaining their original accessible names and illustrations. Third game retains its existing labels with clearer contrast and selection framing.
- Refine existing gradient stops, paper framing and tool tray textures without introducing scenery or changing drawing geometry. Collection cards become compact horizontal cards on mobile, with the original illustrated covers and navigation.
- No new gameplay controls, framework, new action logic, projectile or target-coordinate changes. The existing first-game coordinate fix and its forty-case tests remain intact.
- Existing native buttons remain the touch/keyboard activation surface. Instructional text is not a new live region. Respect reduced motion and increased contrast.

## QA
Preserve existing behavior/coordinate tests. Update the old no-unrelated-text test to explicitly permit only the new guide and ten labels. New tests cover instructional transitions, stable target coordinates when feedback appears, label containment, horizontal overflow, and compact collection cards. CI captures 21 additional screenshot files (desktop, mobile, small mobile; all games and collection). Actual browser and visual review pending CI. No physical-device or designer approval claimed.
