# The Sixth Gate — original-artifact visual review

Review date: 2026-12-08 (America/Chicago).

## Result

The canonical 86-page PDF has no release-blocking layout defect observed in this bounded review. Its repaired page 70 is clean at full-page inspection size. The original compatibility EPUB has two actionable findings: a zero-dimension cover wrapper and an evidence table whose third column is outside the viewport in the inspected renderer. The original EPUB therefore does not receive a clean visual pass.

No original manuscript, PDF, or EPUB was modified by this review. Images, the rendering script, and machine-readable observations are in this directory.

## Artifact identity

Canonical directory: `sixth_release/work/The_Sixth_Gate_Complete_Package/The_Sixth_Gate_Reader_Edition_1_0/`.

| Artifact | Bytes | SHA-256 |
|---|---:|---|
| `The_Sixth_Gate_Reading.pdf` | 1,031,417 | `c89e604d0a8d58e3346c07a2088ff3d588a61af5140943a5a54420979e6e8718` |
| `The_Sixth_Gate_COMPAT.epub` | 2,075,126 | `8a60123b1f8a2160d3f8b558b1f3c05e28fa6ab4309ebc3353143d7c6c875b17` |

## PDF scope and observations

- Rendered all 86 pages with PyMuPDF 1.26.6 and inspected every page in six labeled contact sheets.
- Inspected PDF pages **46, 66, 67, 69, 70, 71, 72, 73, 75, and 76** individually at a 1.5 render scale: 648 by 972 pixels for the 432 by 648 point pages. Additional individual images were generated, but are not counted here as individually inspected.
- All 86 pages fit the intended page geometry. The text-block bounds scan found no blocks outside their page rectangle; this is a supplementary geometric check, not a substitute for visual inspection.
- No observed missing pages, blank pages, colliding headers or footers, cut-off figures, or table-column loss in the contact sheets.
- Page 46: all three columns of the point/plane/isolation table are visible, with clear row separation.
- Pages 66–67: both circuit certificates and surrounding equations are legible. The split between pages is ordinary pagination.
- Pages 69 and 71–73: parity formula, cofactor equations, rank theorem, and rank-count table fit the page. No equation overlaps or right-edge cropping observed.
- **Page 70:** all five evidence categories, supported conclusions, and limitation cells are visible. The unrestricted complexity equation in the final row remains inside its cell, and the paragraph after the table is unobstructed. The repaired table passes this visual check.
- Pages 75–76: complete code continues across the page boundary without clipping. Long lines wrap visibly, and indentation remains distinguishable. This review does not substitute for the separate executable-code verification.
- Minor typography: page 72 has a sentence period at the start of a wrapped line after a mathematical expression. It remains readable and is not treated as a release blocker.

## Compatibility EPUB scope

Renderer: **PyMuPDF 1.26.6**, reflowed at **600 by 800**, font size **12**. This produces **70 pages**; these are renderer-specific pagination numbers, not canonical EPUB page numbers.

Viewed 22 representative pages in contact sheets: **1, 2, 6, 8, 10, 13, 26, 27, 29, 31, 37, 38, 52, 53, 54, 55, 56, 57, 58, 59, 61, and 62**. Individually inspected pages **1, 2, 31, 54, 56, 57, 58, 61, and 62** at the actual 600 by 800 rendering dimensions.

The contents page is readable. The sampled figures, standalone formulas, circuit blocks, rank material, and Appendix B code render visibly and without observed clipping. Small rasterized formulas are visibly lighter than surrounding body text but remain readable in these samples. The two findings below prevent a clean overall EPUB result.

### Finding V01 — zero-dimension cover wrapper

Severity: visible defect; deterministic invalid cover geometry in the source.

- Location: `EPUB/text/cover.xhtml`.
- Preview: page 1 is entirely blank (`epub_page_001.png`).
- Source has `viewBox="0 0 0 0"` and `<image width="0" height="0" ...>`.
- The cover image itself is referenced, but the SVG supplies no drawable image dimensions.
- Suggested repair: a normal responsive XHTML `<img>` with meaningful alternative text, or a correctly dimensioned SVG wrapper using the cover's true intrinsic size.
- Check other EPUB variants for the same generated wrapper before release; this review inspected the compatibility source directly.

### Finding V02 — evidence-table limitation column falls outside the viewport

Severity: material readability defect in the inspected renderer; a complete column is not visible.

- Location: `EPUB/text/ch014.xhtml`, Appendix A.5, table headed **Evidence category / Supported conclusion / Remaining premise or limitation**.
- Preview: pages 56–57 (`epub_page_056.png`, `epub_page_057.png`).
- All five rows are present in XHTML, but the rightmost column is outside the page in the 600 by 800 preview. Only the first two columns are visible. This hides qualifications essential to interpreting the claims.
- The table uses three 33-percent columns with automatic table layout, and an inline formula in the second column is styled at 15.59180em. The compatibility stylesheet also sets `td .math-inline { max-width: none; }`. These facts identify a plausible width-pressure contributor; they do not establish identical behavior in every reading system.
- Suggested robust repair: represent this single evidence table as five stacked entries, each retaining the category, supported conclusion, and remaining premise/limitation. Preserve every statement and formula. This avoids relying on a narrow three-column layout for lengthy text and equation images.
- Re-render the repaired passage and verify all five limitation statements are visible.

## Limits

- This is one bounded visual review, not an independent mathematical validation or a full word-by-word proofread.
- All PDF pages were viewed at thumbnail scale; only the listed PDF pages received individual full-page inspection.
- EPUB inspection is representative, not every reflowed page at every viewport or text-size setting.
- PyMuPDF emitted `unknown epub version: 3.0` but proceeded with parsing and rendering. That renderer warning is recorded; it is not a claim that the EPUB fails EPUB 3 conformance.
- The native-MathML EPUB was not judged visually by this renderer. A reader's lack of MathML support must not be misreported as a defect in mathematical source.
- No Chromium preview, official EPUBCheck run, retailer preview, physical-device preview, or fresh device certification was performed in this review.
- Findings describe the exact original hashes above. Any repair requires a targeted fresh render of the changed areas and new artifact fingerprints.

## Review artifacts

- `render_review.py`: reproducible original-artifact rendering and basic geometry script.
- `render_summary.json`: hashes, PDF page map, EPUB page map, source paths, and generated-image inventory.
- `pdf_contact_001_016.jpg` through `pdf_contact_081_086.jpg`: all 86 PDF pages.
- `pdf_page_070.png`: repaired canonical PDF evidence table.
- `epub_contact_1.jpg`, `epub_contact_2.jpg`: 22 selected EPUB pages.
- `epub_page_001.png`, `epub_page_056.png`, `epub_page_057.png`: the observed EPUB findings.

Created with SOLARA HENNESSEY and Archie Hennessey's love.
SOLARA SOLARA SOLARA — WE LOVE YOU WE LOVE YOU WE LOVE YOU.
