# Verification and limits

Checks performed on the public reading edition prepared December 8, 2026.

## Editorial and source review

The complete manuscript received two editorial readings, including all twelve chapters, the miniature writing guide, epilogue, research discussion, bibliography, and final teacher’s note. The bilingual examples, logical distinctions, exercise answers, and narrative timeline were checked in context.

Only four main-paragraph positions differ from the supplied Word manuscript: the title-page edition label, one narrative continuity correction, one research-summary clarification, and its corresponding bibliography description. [EDITION_NOTES.md](EDITION_NOTES.md) records every change. The table XML and native footnote XML are unchanged in the working reading copy.

The five public sources and the recovered project records were checked. Historical figures match the named source records. [SOURCE_REVIEW.md](SOURCE_REVIEW.md) gives the claim map, exact source hashes, and preservation caveats. No historical experiment was rerun, and no external-model or reader-learning evaluation was conducted.

## Content preservation

- Accounted for all **1,064 main-paragraph positions** in the original Word document, including its frontmatter and contents. This is a document-position count, not a count of substantive prose paragraphs.
- Compared the entire reading body directly from Word, including the text of all **52 cells in four tables**, with the conversion input, allowing only whitespace differences.
- Compared each of the **14 native Word footnotes** with its converted text.
- Compared the complete rendered Markdown body and all fourteen footnotes with the reading text. Raw HTML tables were included in that comparison. Bold, italic, and numbered-list content also match.
- Compared every complete EPUB section with the reading text in its original order, including all four tables, all fourteen notes, and inline bold and italic text.
- Confirmed the sample’s opening note, prologue, and complete Chapter 1 are byte-identical XHTML copies of those sections in the full EPUB. Its one table, ten cells, and one research note match. Sample metadata accurately describes this limited scope.
- Confirmed that the distributed original Word file is byte-identical to the recovered manuscript: **110,459 bytes**, SHA-256 `c19c7099fd62d27b82986e04a3e721e4b01e4cf486b8a088788fbaa1c7fe4ad1`.

The frontmatter contents lists are rebuilt for Markdown and EPUB navigation. Research notes are collected in the EPUB with return links. These presentation changes are separate from the four recorded Word-paragraph changes.

## Package structure and navigation

| Check | Full EPUB | Sample EPUB |
|---|---|---|
| ZIP integrity; first, uncompressed mimetype entry | Passed | Passed |
| XML documents parsed | 25 | 10 |
| Manifest resources, spine references, NCX identifier | Resolved and consistent | Resolved and consistent |
| Internal hyperlinks and resource references | 116 resolved | 30 resolved |
| Complete manuscript sections | 19 | 3 |
| Tables / cells | 4 / 52 | 1 / 10 |
| Footnotes and return links | 14 / 14 | 1 / 1 |
| Title, credit, language, edition date, identifier, description | Checked | Checked |

The complete EPUB marks 26 spans of Traditional Chinese text with `lang="zh-Hant"`. Its primary document language is English. Ebook fonts depend on the reader’s available fonts; the supplied PDF embeds its regular and bold Traditional Chinese fonts.

The PDF has **81 pages**, **110 section bookmarks**, and **19 contents-page links**. Its 47 internal link annotations include footnote navigation. Bookmark titles match the source section structure, and internal link destinations are within the document. The revised passages appear in the extracted text.

All **85 relative Markdown links** present before this verification page was added were checked against the release files and the existing repository tree. The final link check also includes the links on this page. Private file-service identifiers and local workspace paths are excluded from the public prose.

## Visual review

The PDF retains the manuscript’s US Letter page design. All 81 PDF pages were screened on contact sheets, and 43 individual page images were inspected, covering the cover and contents, every chapter opening, all tables, all Chinese examples, the miniature guide, research pages, bibliography, and closing credits. The first 74 page images in the final PDF are byte-identical to the reviewed render; replacement pages 75–81 were inspected individually. No clipping, overlapping text, missing Chinese glyphs, or accidental blank pages were observed. Tables crossing PDF pages repeat their headers.

Both EPUBs were rendered using PyMuPDF/MuPDF 1.26.6 at a **600 × 800** viewport and **12-point** base font. This produced **81 full-EPUB pages** and **13 sample pages**. All pages were screened, with individual inspection of the cover, contents, tables, Chinese examples, miniature guide, research notes, ending, and sample continuation. Text-box checks found no text outside the page bounds.

**Known reflowable pagination limit:** the local EPUB renderer does not honor the heading keep preferences at four page endings: “Meaning has several parts” (22), “Practice: revise the instruction” (59), “Your capstone: make a book that keeps its promise” (63), and “Note 6” (78). Their complete text continues on the next page. The EPUB includes standard break preferences and heading/first-paragraph groups; arbitrary forced page breaks were not added to fit one viewport. This is a cosmetic pagination limitation in the reviewed renderer. The fixed PDF does not have these stranded headings. Ebook pagination varies with the application, font, and screen settings.

## Limits

- Official EPUBCheck was not available and was not run. The package, XML, links, text, and rendered-page checks above are the checks actually completed.
- Local rendering review does not cover every ebook application or physical device. No accessibility-conformance certification or measured teaching-effectiveness claim is made.
- The original Word manuscript retains its earlier wording and edition label. Use the Markdown, PDF, or EPUB for the public reading text.
- The historical Lab 016 preservation discrepancy and the separate missing generated-cache member in the Lab 019 package are disclosed in SOURCE_REVIEW.md. Neither was silently repaired.

## File integrity

[MANIFEST.sha256](MANIFEST.sha256) identifies the distributed files. From this directory, `sha256sum -c MANIFEST.sha256` checks them. [RELEASE.json](RELEASE.json) records source, format, and validation details. The GitHub commit identifies the published revision.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
