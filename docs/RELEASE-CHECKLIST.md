# Phase 5 — v1.0.0 release candidate

## Verified baseline

- [x] PR #6 merged (2026-12-05).
- [x] [Retry-safe CI fix](https://github.com/hmmftg/mohammad-java-land/commit/1bbfbfed373dd96a909ea45e5fa4572fd588be83).
- [x] [Baseline run 47530995160](https://github.com/hmmftg/mohammad-java-land/actions/runs/47530995160): 46 behavioral + 3 screenshot tests, deployment job successful.
- [x] Local font license and existing asset credits recorded.
- [x] Both drawing routes retained in source.

## Before release

- [ ] Phase 5 pull request CI passes, including Node release tests and the existing browser suite.
- [ ] Merge only after reviewing the diff.
- [ ] Main workflow deploys successfully and the new live integrity step verifies the expected full commit, all four directory routes (three games and collection), every public asset and the raw payload budget (1,500,000 bytes).
- [ ] Open all three production game URLs and the collection on desktop and a physical phone; verify touch, keyboard, reduced motion and legible Persian text.
- [ ] Review actual screenshot output from CI against historical images; record accepted differences and select approved reference images. No screenshot is automatically approved.
- [ ] Review performance JSON attachments, record actual values and limitations. Emulated Chromium with local unthrottled HTTP is not a physical-device performance audit.
- [ ] Complete [designer playtest](DESIGNER-PLAYTEST.md) with the original designer. Record any corrections or accepted provisional identities; no assumptions.
- [ ] Check privacy and asset licenses, and confirm no unexpected published files or runtime external requests.
- [ ] Record explicit owner release approval, then tag the verified main commit as v1.0.0 and publish the GitHub Release.

## Evidence and limits

Baseline screenshots/report: [browser-validation artifact](https://github.com/hmmftg/mohammad-java-land/actions/runs/47530995160/artifacts/15937556671). Artifacts are temporary; retain selected approved images in the repository after review. Direct GitHub DNS access in the implementation container is blocked; full tests and public deployment verification are delegated to GitHub Actions. No physical-device, WCAG, visual or designer approval is claimed.

The generated `release.json` contains only package version, commit SHA, file lengths and SHA-256 digests. It is not analytics or a runtime dependency. A mismatch after publication fails the workflow, with bounded retries to accommodate CDN propagation. The deployment itself may already have succeeded; a failed check must not be interpreted as proof of rollback.

## Release procedure

1. Confirm the checklist and the successful main workflow.
2. Open the production pages: https://hmmftg.github.io/mohammad-java-land/, https://hmmftg.github.io/mohammad-java-land/new-version/ https://hmmftg.github.io/mohammad-java-land/third-version/ and https://hmmftg.github.io/mohammad-java-land/collection/.
3. Verify the public release manifest matches the approved commit.
4. Create a GitHub Release targeting that exact commit with tag `v1.0.0`, using CHANGELOG.md as notes. Do not tag an unreviewed newer commit.
5. Link the final release and evidence in README.

No tag or GitHub Release has been created as part of this candidate PR.


### Illustrated editions
- Run `npm run sync:illustrated` when canonical game HTML changes; release tests reject stale generated pages.
- Verify `/illustrated/first/`, `/illustrated/second/`, `/illustrated/third/` as well as the four existing routes. Verify all five WebP asset rows and the separate Persian edition links.
- Review actual screenshots in `docs/screenshots/illustrated/` on desktop and mobile; confirm both versions remain accessible and motion preferences work.
