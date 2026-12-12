# Phase 44 — Paper particles and playful effects

## Plan
1. Give the existing local cartoon toy a colorful, short-lived paper-star trail.
2. Add floating pastel frost motes near the penguin's existing snow art.
3. Improve existing bubbles, steam and feedback panel with layered paint.
4. Preserve child-friendly simplicity: no new buttons, settings, dependencies, assets, timers or gameplay changes.
5. Extend existing fast tests and current screenshots without adding phase-specific suites.

## Implementation
Six bounded SVG paper confetti pieces are children of the existing local toy carrier, with independent opacity, rotation and scale animation. The full demo is clipped to its existing card; reduced motion uses static artwork. The existing effect cleanup removes every particle. This is an artistic paper decoration, not a physical exhaust or weapon simulation. No map-flight or conflict-related changes.

Six stationary snow-dust placement groups have independently drifting inner motes in the penguin scene. Existing ambient pause and reduced-motion behavior are preserved. Layered gradients enrich the original water bubbles and ship steam without altering animation names, counts or timing. The Persian feedback panel receives subtle paper-edge shading.

## Verification
Extend existing tagged picture and artwork checks for bounded particle count, local containment, pointer isolation, changing visual properties, static reduced-motion fallback, cleanup and stable parent geometry. Current screenshots remain ten static views. The fast gate remains 36 browser tests plus 20 release tests. CI and actual visual review pending.
