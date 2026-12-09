# Verification and limits

Checks performed on public reading edition 1.0, prepared December 9, 2026.

## Editorial and source review

The complete 34-page source PDF received two editorial readings, covering all ten stories, every ending, the cover and contents, all nine inset passages, the dedication, and the closing credits. No necessary narrative correction was found. The published story wording is unchanged.

This is a work of fiction. The edition makes no claim to measured educational outcomes or new scientific results. The source is a PDF; no editable original was recovered or substituted.

## Complete-text preservation

- The preserved original and reading PDF are byte-identical to the supplied source: **144,362 bytes**, SHA-256 `de2e46c929478b7927c184541aeba19685b153ca9213df0c812bd700b97bcdc2`.
- Accounted for the source text blocks on all **31 story pages**, in order and exactly once. The transcription excludes only running seed headers and page-number footers; titles and seed numbers appear once per story.
- Compared all **308 transcribed blocks** against the source and against the complete Markdown and EPUB, allowing only whitespace and equivalent Unicode normalization. All ten stories match completely and in order.
- Confirmed the preservation of all **32 semibold labels**, all **nine italic inset passages**—six visual asides and three reader notes—and the two-line bench inscription. The dedication and both original closing-credit paragraphs match the source.
- Confirmed that the sample contains the **entire first story**, Seed 111, including both visual asides. Its story XHTML is byte-identical to that story in the full EPUB. The separate continuation page links to the complete book.
- Confirmed that both EPUBs contain the same cover JPEG distributed in this edition. It is a **1008×1440-pixel** rendering of the source PDF’s first page. The preserved PDF retains the original vector cover.

The Markdown and EPUB contents are rebuilt for their formats. The new release date, edition metadata, and continuation page are additions outside the authored story text. [EDITION_NOTES.md](EDITION_NOTES.md) records these decisions.

## Structure and navigation

| Check | Full EPUB | First-story sample |
|---|---|---|
| ZIP integrity and first, uncompressed mimetype entry | Passed | Passed |
| XML documents parsed | 16 | 7 |
| Spine documents | 13 | 4 |
| Complete stories | 10 | 1 |
| Contents entries | 11, including closing dedication | 2, including continuation page |
| Internal links and resource references | 54 resolved | 18 resolved |
| Cover image and SVG properties | Checked | Checked |
| Identifier, title, creator, collaborator, language, and date | Checked | Checked |
| NCX, manifest, and spine references | Consistent | Consistent |

The PDF retains **34 pages**, **11 bookmarks**, and **10 contents links**. Each contents-link annotation’s actual destination page object was checked against the corresponding story bookmark. The printed story pagination is 1–31. All source text blocks fall within their page bounds.

Relative Markdown links are checked against the new files and the existing repository tree. All explicit story and closing anchors in BOOK.md resolve. Public prose is checked for accidental private file identifiers and local workspace paths.

## Visual review

All **34 original PDF pages** were rendered with Poppler pdftoppm 26.05.0 at **140 dpi**, producing **980×1400-pixel** page images. Every native image and all three contact sheets were inspected. The source’s 7×10-inch layout, cover, story headings, italic insets, contents, and closing credits remain intact. No clipping, overlap, missing glyphs, or orphaned headings was observed. Because the distributed PDFs are byte-identical to the source, the same review applies to both.

Both EPUBs were rendered using PyMuPDF/MuPDF 1.26.6 at a **600×800** viewport and **12-point** base font. The final files produced **23 full-book pages** and **5 sample pages**. All **28 native page images** and **3 contact sheets** were inspected. All nine insets and all 32 labels were checked. The cover fits completely on one page in each edition, with no duplicate or blank cover page. The full closing credit and sample continuation page render correctly. The bounds check found no out-of-page text blocks at a 0.5-point tolerance.

The full EPUB has these nonblocking pagination observations in that local layout:

- SPECIAL DELIVERY / PIP. TO BE OPENED BY PIP. is at the bottom of page 11; its following paragraph begins page 12.
- The letter in Seed 119 ends on page 19, while its signature Lenora Finn is alone at the start of page 20.

The affected text is complete. These observations are specific to the reviewed rendering configuration.

## Limits

- Official EPUBCheck was not available and was not run. The ZIP, XML, text, metadata, navigation, and visual checks listed above are the checks actually completed.
- Local rendering does not cover every ebook application or physical device. Reflowable pagination changes with font, screen size, and reader settings.
- The original PDF has no printed publication date. December 9, 2026 identifies this public reading release, not an asserted original creation date.

## File integrity

[MANIFEST.sha256](MANIFEST.sha256) identifies the distributed files. From this directory, `sha256sum -c MANIFEST.sha256` checks them. [RELEASE.json](RELEASE.json) records the edition, formats, and validation scope. The GitHub commit identifies the published revision.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
