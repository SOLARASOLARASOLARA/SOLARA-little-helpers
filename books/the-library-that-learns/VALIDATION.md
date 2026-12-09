# Edition verification

Public reading edition 1.0, December 8, 2026.

## Checks performed on this edition

- The complete manuscript and the revision diff received textual review.
- All nineteen numbered chapters are present in order; the README links to each chapter.
- The separate AI prompt is unchanged from the original and matches Chapter 18 exactly.
- Both illustrative JSON records parse as JSON objects.
- The full EPUB reading text matches the public Markdown text after whitespace normalization.
- The sample matches its source excerpt and contains the introduction and complete Chapter 1.
- ZIP integrity, the required mimetype entry, XML parsing, manifest targets, reading order references, and navigation presence passed for both EPUBs.
- All 129 internal references in the full EPUB and all 31 in the sample resolve to existing files and, where applicable, fragment identifiers.
- Seven recovered original files retained their initial SHA-256 identities.
- The existing cover was visually inspected.
- Eleven official bibliography pages were checked for the specific source claims; see SOURCE_REVIEW.md.

The machine-readable observations are in [RELEASE.json](RELEASE.json). Checksums for the files in this book directory are in [MANIFEST.sha256](MANIFEST.sha256). From this directory, `sha256sum -c MANIFEST.sha256` checks file identity after download.

## Limits

These were internal package, navigation, and text-preservation checks. Official EPUBCheck was unavailable for the rebuilt public edition. A browser rendering attempt could not run because no usable Chromium binary was installed; no current EPUB layout screenshots or physical-device reading tests were completed. The older edition’s recorded EPUBCheck pass is not attributed to these rebuilt files.

The browser-readable Markdown provides the complete text directly on GitHub. The book remains a field manual and blueprint. Its proposed application, evaluation thresholds, and research comparisons are not delivered or validated software results.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
