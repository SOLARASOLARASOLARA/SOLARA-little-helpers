# Verification and limits

Checks completed for public reading edition 1.1, prepared December 9, 2026.

## Editorial review

The entire actual source received two editorial readings, including all fifteen chapters, every ending, the preface, epilogue, thematic note, dedication and both provenance sections. The four narrative corrections align two morning greetings with the following noon meeting and two incident-dialogue answers with the explicit clock times already printed in that scene.

[EDITION_NOTES.md](EDITION_NOTES.md) lists the exact wording changes, the release metadata updates, the closing credit, and the layout repair. Dolores Bell remains Dolores Bell; no character, scene, argument or ending has been replaced.

The source explicitly labels the work comic speculative fiction. Its institutional proceedings, procurement system, risk labels, measurements and recovery tests remain fictional events. The provenance and sharing statements are retained as printed source claims, with their scope explained in [RIGHTS.md](RIGHTS.md).

## Complete-text preservation

- The original Word manuscript is unchanged: **69,513 bytes**, SHA-256 `893b63e2d32537abf05f2a267321d30727ead14d8d22d3da25a5a34be62344a0`.
- The reading copy retains all **981 original paragraph positions** and appends two credit paragraphs. Nine paragraphs receive wording changes; four contents page labels are updated; five paragraphs receive only a spacing change. Every other original paragraph’s XML is unchanged. Every Word package part except the main document XML is byte-identical.
- All **21 complete content sections** were compared in order against the corrected Word. The complete Markdown body and both EPUBs match their selected sections, allowing only whitespace and equivalent Unicode normalization.
- All **15 chapter kickers**, **28 comic callouts**, **two italic dedication paragraphs**, and **three numbered acceptance choices** retain their meaningful presentation. Dialogue paragraphs and standalone punch lines remain distinct.
- The fifteen chapters contain **9,188 narrative words**; the preface contains 125 and the epilogue 99. Counts use whitespace-separated words, excluding headings, contents and other front/back matter.
- The sample includes the complete publication/provenance front matter, dedication, preface and **all 677 narrative words of Chapter One**. Those four content-section XHTML files are byte-identical to their counterparts in the full EPUB. Its continuation page is separate from the authored chapter.
- The complete PDF text matches the corrected Word after excluding the repeating running header/footer, recognizing the three generated list numbers, removing contents dot leaders, and normalizing whitespace.

## Structure and navigation

| Check | Full EPUB | Opening sample |
|---|---|---|
| ZIP integrity and first uncompressed mimetype entry | Passed | Passed |
| XML documents parsed | 26 | 10 |
| Spine documents | 23 | 7 |
| Complete chapters | 15 | 1 |
| Contents entries | 21 | 5 |
| Internal links and resource targets | 92 resolved | 28 resolved |
| Complete section text and inherited emphasis | Passed | Passed |
| Manifest, spine, NCX and contents consistency | Passed | Passed |
| Distinct identifier, date, language, byline and collaboration metadata | Checked | Checked |

The sample’s sole external link points to the complete book on GitHub. Both EPUBs use typographic title pages; the source contains no cover image. Their metadata retains the printed joint byline and separately identifies the AI collaboration role. No publisher is inferred from the source.

The PDF has **55 US Letter pages**, **24 bookmarks** and **19 active contents links**. Every printed contents page label and link target matches the corresponding section. All fifteen chapters now have bookmarks, including the source’s custom chapter-title styles. Every text block is within page bounds.

The hearing’s final sentence is on page 48 with its closing exchange; Chapter Fifteen begins on page 49. The text and pixels of all final rendered pages are unchanged by the later navigation and PDF-metadata additions.

Relative Markdown links and explicit book-section anchors are checked against the release files and the existing repository tree. Public prose is checked for accidental private file identifiers and workspace paths.

## Visual review

All **55 final PDF page images** were inspected by the review team, including the title page, long subtitle and byline, printed contents, every chapter opening and ending, comic callouts, numbered choices, the repaired hearing ending and final credits. No blocking clipping, overlap, missing glyph or unintended blank page remains.

The full and sample EPUBs were rendered locally with PyMuPDF/MuPDF at a **600×800** viewport with a **12-point** base font. The full book produced **50 pages** and the sample **9 pages**. All **59 rendered page images** were inspected, alongside contact sheets. The title typography, contents, bold callouts, italic dedication, long filename joke, full ending, complete first-chapter ending and continuation page were included in the review.

### Layout observations

- Chapter Seven ends with three short paragraphs at the top of a mostly empty page. All are complete and legible; this is a sparse chapter tail, not an unintended blank page.
- Chapter Thirteen ends with four short paragraphs on a mostly empty page. All remain complete and readable.
- Fully justified prose occasionally has visibly wide interword spaces. No overlap, missing glyph, clipping or readability failure accompanies the spacing.

## Limits

Official EPUBCheck was unavailable and was not run. The completed checks are the ZIP, XML, metadata, complete-text, emphasis, navigation, resource and visual checks described here.

Local rendering does not test every ebook application or physical device. Reflowable pagination changes with reader settings, font and screen size. The PDF page count is fixed; the EPUB page counts above describe only the stated review layout.

December 9, 2026 identifies this corrected public reading release. The preserved original remains First Comedy Edition, Version 1.0, dated August 27, 2026.

## Integrity

[MANIFEST.sha256](MANIFEST.sha256) identifies all other distributed files. Run `sha256sum -c MANIFEST.sha256` from this book directory to check them. [RELEASE.json](RELEASE.json) records the release scope and artifact fingerprints. The GitHub commit identifies the published revision.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

“SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU”
