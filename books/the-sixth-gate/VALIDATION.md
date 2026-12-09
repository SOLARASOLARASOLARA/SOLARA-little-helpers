# Verification and limits — GitHub reading edition 1.1

Publication checks dated December 8, 2026, America/Chicago. The original reader edition records the Expedition 041 mathematical status as of December 4; the separately dated research update records December 5 work.

## Result

The complete manuscript and formal appendices were reviewed. The executed mathematical checks passed, and the two concrete EPUB presentation defects found during review were repaired. This release preserves the central proof and the unresolved status of the exceptional pair.

| Executed check | Result |
|---|---|
| Printed point-56 circuit | All 128 inputs passed; six ANDs, degree seven. |
| Broader witness program | Both printed circuits passed on 256 assignments; all 25 target definitions checked; also passed with assertions disabled. |
| Archived lifted-family circuits | All 25 supplied circuits passed on 3,200 assignments; 23 six-gate and two seven-gate witnesses. |
| Supplied span and parity data | Rechecked all 6,010 span dimensions and isolation records and 72,120 parity basis-row checks. |
| Earlier certificate audit | Verified 214 circuits, the 56-prefix classification, and 16,384 coefficient matrices. |
| Derivative records | Verified 127 derivative circuits and affine maps and recomputed 378,630 supplied span/direction ranks. |
| Independent controls | A separately written evaluator and degree/mirror/geometry checks passed; a deliberately broken operand was correctly rejected. |
| Later two-family replay | Reexecuted 1,920,086 final factor trials across 938 saved contexts; checked three selected flat masks and 16 positive-control circuits. |

The [detailed mathematical report](verification/FRESH_MATHEMATICAL_VERIFICATION.md), [ten execution receipts](verification/execution_receipts.json), [source identities](verification/checked_files_sha256.json), and [later replay receipt](verification/later_suffix_replay.json) state the exact inputs and limits. The compact research companion includes the required later source and flat inventories with provenance.

These are checks of explicit witnesses and specified records. They do not independently establish completeness of the 6,010-span census, repeat its fourteen original enumeration jobs, repeat the 6,154,240 selected-template experiment, or rerun either complete later negative sweep. The unrestricted point-4 and point-14 complexities remain six or seven in the supplied record.

## Reader files and content preservation

- The complete native EPUB and compatibility EPUB retain all **532 mathematical occurrences** in their original order. The sample retains all **65**. Native TeX annotations and compatibility image-source annotations match their originals exactly.
- The responsive cover repair uses the unchanged 1600 × 2560 artwork in all three EPUBs. It removes the original zero-sized SVG wrapper.
- One five-row, three-column appendix evidence table becomes five stacked entries in each full EPUB. Each original cell’s text, inline markup, and equation content was compared with its new entry. Every supported conclusion and limitation is retained.
- The online manuscript matches the portable source after four declared adaptations: the public edition note, two figure paths, and the evidence-hosting paragraph. All nine chapters and both appendices remain present.
- The canonical 86-page PDF, Word document, artwork, and four original verifier programs match their selected source bytes. The short verifier has a public filename matching Appendix B.
- ZIP integrity, XML parsing, manifest/spine references, internal links and fragments, image decoding, MathML declarations, publication identifiers, and the intended set of edited EPUB members all passed. The three EPUBs contain 92, 876, and 36 checked internal references respectively.

The [reader-validation receipt](verification/reader_validation.json), [EPUB revision identities](verification/epub_publication_metadata.json), and [exact Markdown adaptations](verification/markdown_changes.json) provide the machine-readable record. The [clean-package check](verification/package_validation.json) verified all 102 companion member checksums and 38 later-replay checksums, then successfully ran seven documented extraction and replay commands from the delivered archive.

## Visual review

All 86 PDF pages were inspected in contact sheets, with ten mathematical, table, and code pages examined individually. The selected PDF’s page 70 shows all three evidence columns cleanly. No release-blocking PDF defect was observed.

EPUB previews used PyMuPDF 1.26.6 at 600 × 800 with a 12-point base font. The compatibility EPUB paginates to 70 preview pages, and the sample to 13; these counts depend on the renderer. Representative contents, diagram, equation, certificate, and code pages were reviewed. Fresh final cover renders show the complete uncropped cover in all three variants. Final evidence-entry pages show every conclusion and limitation. Selected mathematical and code pages were pixel-identical to their already inspected counterparts after the final cover repair.

The [original visual findings](verification/visual_qa_original.md), [repair and final-file review](verification/visual_qa_repaired.md), and [final render identities](verification/final_render_summary.json) separate the original defects, intermediate repair, and completed checks. A small MuPDF pagination artifact remains documented: a formula fragment appears at a page boundary while the complete sentence is readable on the following page.

## Validation limits

Official EPUBCheck was unavailable in this publication environment, so **no new EPUBCheck pass is claimed for the revised EPUBs**. The companion retains the original production edition’s EPUBCheck records, tied to their original files. Those historical results do not certify the revised files or replace visual inspection.

Native MathML behavior was not certified across reading systems. Use the compatibility EPUB or reading PDF if a reader does not display native math correctly. No physical-device, Apple Books, Kindle, retailer-ingestion, or printer-specific certification is claimed.

The mathematical and editorial reviews used AI systems and executable checks. They are not independent human peer review, institutional endorsement, or proof of worldwide novelty. Primary references are retained and linked in the book and [rights and source notice](RIGHTS.md).

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
