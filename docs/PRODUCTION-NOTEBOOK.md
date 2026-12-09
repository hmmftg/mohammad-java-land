# Production illustrated notebook (Phase 13)

Baseline: `1e42bbe7867d036fda890718d9f6549c890bcb8d` (merged PR 14).

## Runtime artwork from the extraction

14 new local WebP files; 78 separately addressable atlas cells at their native crop dimensions plus four source frame nine-slices, three text-free source button skins, actual spiral binding and paper texture. Added WebP payload: 346,546 bytes. The entire previous 411-asset archive is not copied into public/: it contains overlapping composites, alternate drawings, printed counters, duplicate fragments, and rig references. The runtime set uses selected real pixels from that archive and does not rescale them into uniform 80×80 cells. WebP encoding is optimized, not bit-identical to the PNG sources. Source mappings, exact bounds, hashes, masks and rig pivots are in `production-assets.json`.

- Collection and all three illustrated editions: actual extracted foliage, ornamental corners, star and illustrated covers, boy, rainbow, cloud, sun, pencil cup, colored crayons, paper and spiral artwork. The buttons use source endcaps and a text-free color strip around real Persian labels. Keep all six collection links and classic-version links.
- First: all ten tools use native transparent sticker art; reuse the exact same rendered art for the existing symbolic action preview. Native scenery crops enrich the forest, coast, guide and buildings within the existing non-interactive landscape, with no change to the original selectable regions or target coordinates. The reference landscape contains printed counters and a baked selected target; those composite pixels are intentionally excluded.
- Second: actual water, soil, shrine, ship and control artwork. The ship is masked from the original board, excluding its printed scores and speech. Separate smoke, local water/sprout/trim light effects use existing active states. Preserve all eight family figures and their limb animations rather than replacing them with the three reference figures.
- Third: actual board crops for keyring, box, containers, pilot, truck, tracked vehicle, round ornament, boat, four figures, wing, and four-branch ornament. Actual extracted loop, spinner, wheel hubs, disc and ornament are separate image layers; their pixels are removed from the base. Rotations use stationary explicit pivots and reduced-motion behavior. Shapes without a reliable reference match remain canonical.

## Maintenance and validation

The production stylesheet is loaded only by illustrated and collection pages. Shared gameplay controllers, original flags, action state, timings and coordinate mappings are unchanged. Generated illustrated entry pages remain reproducible via `npm run sync:illustrated`. No external asset URLs or extra runtime dependencies.

Static JS checks, exact uploaded blob hashes, source metadata validation, native-size decoding, actual frame/ornament checks, local part count, state cleanup, reduced motion and screenshot tests. The classic coordinate suites remain unchanged; full CI browser execution and actual game screenshot review are pending. The source concept is flattened, so some mask edges and scenery compositions are reconstructed rather than a pixel-identical full-screen replica. No new scores, levels, lives, weapons behavior or target mechanics were introduced.
