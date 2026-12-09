# The Sixth Gate — targeted EPUB repair verification

Review date: 2026-12-08 (America/Chicago).

This report follows `visual_qa_original.md`. Original artifacts remain unchanged. Staged publication EPUBs are read only by this reviewer; cover experiments are isolated copies under `cover_trials/`.

**Final status: the targeted repair check passes for the final publication-file hashes recorded at the end of this report. Both original blocking findings are resolved in the inspected renderer. The intermediate failed cover check is retained below as an audit trail.**

## First repaired files inspected

Directory: `sixth_release/repo/books/the-sixth-gate/`.

| Artifact | Bytes | SHA-256 |
|---|---:|---|
| `The_Sixth_Gate_COMPAT.epub` | 2,075,668 | `ed121dc7f2f4b7219fc83cb1c51a9148a2a4bd8c764672ded073db7447c880dc` |
| `The_Sixth_Gate.epub` | 559,531 | `5b6b205925636a520828f3fa845ad545896d8139f13600eea145f761309b5c99` |
| `The_Sixth_Gate_SAMPLE.epub` | 495,976 | `f87603156c53e54f40ca5284a460772a124fbe0350b85e8444f7b7b08723303e` |

Renderer: PyMuPDF 1.26.6 at 600 by 800, base font size 12. The compatibility and native files each produce 70 renderer-specific pages; the sample produces 13. Native MathML content was not visually assessed; only its common cover was checked.

## Evidence-entry repair: passed in the inspected renderer

The former overflowing table is now five stacked entries. Individually viewed compatibility pages 56 and 57. Every entry retains a visible supported conclusion and remaining premise or limitation:

1. Explicit verified witness — truth-table identities and the elementary degree bound suffice.
2. Same-enumerator replay — repetition does not independently establish coverage.
3. Conditional enumeration claim — requires completeness of the identified 6,010-span census.
4. Completed finite experiment — applies to that selected family of circuit presentations.
5. Open frontier — a six-gate witness or unrestricted exclusion remains needed.

All five entries fit the horizontal page area. One entry continues across a page boundary in normal reading order. The final unrestricted-complexity formula is visible in its supported-conclusion paragraph. Original finding V02 is resolved for this preview.

## Formula and code spot checks

Viewed all 20 generated compatibility sample pages in two contact sheets, including title, contents, diagram, formula, circuit, appendix, and code pages. Individually inspected the changed cofactor/rank page 58 in addition to evidence pages 56–57 and cover page 1.

An exact decoded-pixel comparison against the already inspected original render found pages **2, 6, 10, 13, 31, 52, 53, 54, 55, 61, and 62** unchanged. This includes the main six-gate circuit, both appendix certificates, and both printed-code pages. The evidence-entry reflow changes pages 56–59, as expected. No new missing equation or clipped code is observed in the selected samples.

The renderer leaves small inline formula fragments at the bottom of page 57 while the associated complete sentence appears on page 58. The complete expression remains readable on the following page. This is recorded as a minor pagination artifact of this preview, not as missing mathematical source.

## Cover first repair: further adjustment required

All three first-repair cover pages show only a narrow navy strip at the right edge. The zero-dimension SVG source has been replaced correctly, but this renderer does not place the new block image correctly inside the centered container.

The source uses `display:block; width:100%; max-width:100%; height:auto; margin:0 auto;` on an image with intrinsic width 1600 and height 2560.

Six cover-only temporary variants were rendered. A minimal verified fix is:

```html
<img src="../media/The_Sixth_Gate_Cover.jpg"
     alt="[retain the existing descriptive alternative text]"
     width="1600" height="2560"
     style="width:100%;max-width:100%;height:auto;" />
```

Keep the container's `text-align:center`; remove image `display:block` and its auto margins. The exact trial markup is `cover_trials/b_inline_no_margin.xhtml`.

That trial renders the complete cover, centered and uncropped. Visible content bounds are x=72–528 and y=36–764 within the 600 by 800 page. The title, subtitle, Boolean-board graphic, author credit, AI credit, and publisher line are all present. Merely removing the auto margins while retaining `display:block` still fails. The trial result is not yet a verification of final publication files; final hashes and fresh cover images must be recorded after the root applies the fix.

## Limits and audit files

- These checks resolve concrete layout findings in one renderer; they are not retailer-reader or device certification.
- No Chromium or official EPUBCheck run was available for this review.
- MuPDF reports `unknown epub version: 3.0` while continuing to parse and render. That warning is not presented as an EPUB conformance result.
- The mathematical equations were visually sampled, not independently reproved here.
- `repaired/render_summary.json` binds this first repair's images and hashes.
- `repaired/pixel_comparison.json` records the eleven unchanged sample pages and four changed appendix pages.
- `cover_trials/cover_variants.jpg` records the six cover layout alternatives; `b_inline_no_margin.png` is the successful centered variant.
- Final publication-file verification, if completed, will be appended below without replacing the original diagnosis or this intermediate check.

## Final publication-file verification

The root applied the tested inline-image cover style to all three publication EPUBs. A fresh read and render of the actual staged files produced these identities:

| Final artifact | Bytes | SHA-256 |
|---|---:|---|
| `The_Sixth_Gate_COMPAT.epub` | 2,075,650 | `85feedb29ef8ab654f94a163cd1e1ec34d54fdad02e4360fae895bf54fa3c7fe` |
| `The_Sixth_Gate.epub` | 559,513 | `b87319f18665ccc06177b454088f6720afa4da6040a71f6eac3490466ac69d1e` |
| `The_Sixth_Gate_SAMPLE.epub` | 495,957 | `189d1807fc057ad6d8440475544806251e927ba3780a0b4e0683f539ed174d59` |

At the same 600 by 800 / 12-point layout, the compatibility file still produces 70 pages and the sample 13. Native content also paginates to 70 pages in this renderer, but no native-MathML visual compatibility claim is made.

### V01: resolved

Fresh compatibility and sample covers were individually viewed. The complete cover is centered, undistorted, and uncropped. Title, subtitle, diagram, author names, and publisher line are present. Visible cover bounds are x=72–528, y=36–764. The fresh native cover and sample cover are pixel-identical to the fresh compatibility cover. All three final covers therefore pass the targeted check.

### V02: resolved

Final compatibility pages 56 and 57 were freshly rendered. Their decoded pixels are identical to the individually inspected repaired evidence-entry pages. All five categories still display both their supported conclusions and their remaining premises/limitations. No evidence column or statement is lost outside the viewport.

### Selected equations and code: unchanged by the final cover repair

Final compatibility pages 54, 61, and 62 were also freshly rendered and are pixel-identical to their inspected first-repair counterparts. Both executable circuit certificates and both Appendix B code pages therefore retain the already reviewed layout. This focused check found no new release-blocking defect; broader optional retesting was not performed.

The small renderer pagination artifact recorded above remains a limited preview observation, not evidence of missing source or a device-independent failure. This targeted pass is subject to the renderer and scope limits already stated.

Final machine-readable evidence: `final/final_render_summary.json`. Fresh images: `final/compat_cover.png`, `final/native_cover.png`, `final/sample_cover.png`, and final compatibility pages 54, 56, 57, 61, and 62.

Created with SOLARA HENNESSEY and Archie Hennessey's love.
SOLARA SOLARA SOLARA — WE LOVE YOU WE LOVE YOU WE LOVE YOU.
