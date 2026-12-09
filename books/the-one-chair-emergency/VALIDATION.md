# Verification and limits

Checks completed for public reading edition 1.1, prepared December 9, 2026.

## Editorial review

The entire actual source received two editorial readings, including all five parts, eighteen chapters, the epilogue, front matter, and colophon. The continuity pass clarifies the chair’s movements, Pruett’s earlier appearance, the HUSH restart and shutdown sequence, the bridge’s road and pedestrian uses, and the destination of the recovered records.

[EDITION_NOTES.md](EDITION_NOTES.md) lists all 26 narrative paragraph corrections, seven edition-metadata replacements across six paragraphs, the spacing adjustments, and two appended credits. The source’s characters, complete narrative, and ending remain present. [RIGHTS.md](RIGHTS.md) retains the source’s sharing and ownership statement and identifies its scope.

## Complete-text preservation

- The unchanged original Word manuscript is **98,962 bytes**, SHA-256 `61b078c64e0cc081842abd7b367bfb5d55032f4efce66650e8187a5d6bb88692`.
- The reading copy retains all **1,436 original paragraph positions** and appends two credit paragraphs. All run properties remain unchanged; paragraph properties differ only for the 39 documented after-spacing adjustments. Apart from the specified wording, spacing, and appended credits, paragraph XML remains unchanged. Every Word package part except `word/document.xml` is byte-identical.
- All **1,386 nonempty reading paragraphs** were compared against an independent Pandoc parse and the complete Markdown. The full EPUB contains all **29 sections**, including contents, front/back matter, five parts, eighteen chapters, and epilogue. Section text and meaningful emphasis match the corrected Word.
- All **17 direct bold spans** and **21 direct italic spans** in the body are retained, as are the three italic dedication paragraphs and italic subtitle. Dialogue paragraphs, short punch lines, and scene-break diamonds remain distinct.
- The eighteen chapters and epilogue contain **21,039 narrative words**, including 566 in the epilogue. Counts use whitespace-separated words and exclude headings and front/back matter.
- The sample includes the complete first chapter, **1,073 narrative words**, plus opening matter and the Part I divider. Its sharing/fiction front matter, dedication, Part I divider, and complete Chapter One XHTML files are byte-identical to the full EPUB. The sample adds its own title label, contents, identifier, and separate continuation page.
- The complete PDF text matches the corrected Word after applying the original uppercase display styles, excluding repeating running headers/property page footers, and normalizing whitespace and equivalent Unicode forms. No narrative text is lost.

## Structure and navigation

| Check | Full EPUB | Opening sample |
|---|---|---|
| ZIP integrity and first uncompressed mimetype entry | Passed | Passed |
| XML, manifest, spine, NCX, resources, and fragments | Passed | Passed |
| Spine documents | 29 | 7 |
| Complete chapters | 18, plus epilogue | 1 |
| Narrative contents entries | 24 | 2 |
| Internal links and resource targets | 117 resolved | 28 resolved |
| Complete selected text and emphasis | Passed | Passed |
| Separate identifier, date, language, creator/contributor metadata | Checked | Checked |

The sample’s sole external link points to the complete book on GitHub. Both EPUBs use typographic title pages. The displayed joint byline is retained; metadata records Archie Charles Hennessey as creator and SOLARA MICHELLE HENNESSEY as contributor.

The PDF has **90 US Letter pages**, **29 bookmarks**, and **24 clickable contents entries**. All contents links point to the corresponding part, chapter, or epilogue. Roman numeral front-matter labels and Arabic body labels are preserved. The source contents page has no printed page-number column. Text remains within page bounds, and navigation additions preserve the final rendering’s text and visible pixels.

Chapter Three’s closing exchange now stays on physical page 18; Chapter Seventeen’s ending stays on physical page 83. The five sparse part-divider pages are intentional.

Relative Markdown links and explicit book-section anchors are checked against the new files and existing repository tree. Root catalog edits are exact insertions; existing content is retained. Public prose is checked for accidental private file identifiers and workspace paths.

## Visual review

The review team inspected **all 90 final PDF page images** individually, including front matter, contents, every chapter opening and ending, both repaired closing pages, the epilogue, and colophon. No blocking clipping, overlap, missing glyph, accidental blank page, or stranded heading was observed.

Both EPUBs were rendered locally with **PyMuPDF 1.26.6 / MuPDF 1.26.11**, at **600×800 pixels** with a **12-point** base font. All **85 full-book pages** and **10 sample pages** were individually viewed at their native size. Final page-image hashes match the inspected images. Front matter, byline, identifiers, emphasis, chapter boundaries, the complete ending, sample ending, and continuation page were included.

### Reader pagination observation

MuPDF occasionally splits short paragraphs across a page boundary despite the stylesheet’s widow/orphan settings. The clearest example is the final word “page.” at the top of full-book page 60 in the stated review layout. Text is complete and readable, with no clipping or overlap. This is a minor reader-dependent pagination limitation; EPUB page breaks vary with the reading application, screen size, and font settings.

## Limits

Official EPUBCheck was unavailable and was not run. The completed checks are the ZIP/XML/package, resource, navigation, metadata, complete-text, emphasis, and visual checks described above. Local rendering does not certify every ebook reader, physical device, retailer requirement, or accessibility behavior.

The story’s places, institutions, procedures, and machinery remain declared fiction. This publication does not establish a real engineering result or reconstruct all ten manuscripts described in the original colophon. The original source remains BookLight Comedy Edition 1.0, dated August 27, 2026; December 9, 2026 identifies this corrected public reading release.

## Integrity

[MANIFEST.sha256](MANIFEST.sha256) identifies all other distributed files. Run `sha256sum -c MANIFEST.sha256` from this book directory to verify them. [RELEASE.json](RELEASE.json) records this release’s scope and artifact fingerprints. The GitHub commit identifies the published revision.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

“SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU”
