# Verification and limits

Checks performed on the public reading edition prepared December 9, 2026.

## Editorial and source review

The entire expanded manuscript received two editorial readings, including the prologue, all ten chapters, epilogue, five numbered research notes, and edition note. The readings covered the sequence of discoveries, experimental controls, timing of the harbor emergency, character references, and the distinction between fictional results and actual scientific sources.

Five short story passages were clarified. A sixth changed paragraph updates the release label; two closing credit paragraphs were added. [EDITION_NOTES.md](EDITION_NOTES.md) records the exact edits. No story event, experiment result, numerical quantity, research note, or ending was changed.

All five scientific references were freshly checked against primary sources. [SOURCE_REVIEW.md](SOURCE_REVIEW.md) identifies the supported connections and their limits. No physical experiment was performed, coastal design validated, or fictional result established as a real finding.

## Content preservation

- Accounted for all **684 main-paragraph positions** in the original Word manuscript, including blank paragraphs, title material, and contents. This is a document-position count, not a count of substantive prose paragraphs.
- Compared the working Word document against the source: only **P5, P127, P131, P343, P398, and P560** change. Every other original paragraph has identical XML. The working copy has 686 paragraph positions after the two closing credits.
- Compared the entire reading body from Word with the conversion input and with the complete Markdown and EPUB sections, allowing only whitespace and Unicode-normalization differences. All **15 main sections**, including **10 chapters**, match in order. All **19 bold/italic spans** match in Markdown and the corresponding EPUB sections.
- Compared the complete PDF text, including its front matter and source-style contents, with the working Word document. The comparison excludes page-number footers and disregards whitespace and equivalent Unicode forms; the remaining text matches completely.
- Confirmed that the sample’s complete introductory note, prologue, and Chapter One are byte-identical XHTML copies of those sections in the full EPUB. A separate continuation page describes the sample’s scope and links to the complete release.
- Confirmed that the distributed original Word file is byte-identical to the recovered manuscript: **69,513 bytes**, SHA-256 `bad0a3f38fb49ca69161c7361d831ce4a0357dc128642c59e0f6c9099e08157c`.

Markdown and EPUB contents lists are rebuilt for their formats. The full EPUB preserves all five source URLs and adds optional line-break opportunities within their visible text; neither their characters nor destinations change. The original Word manuscript remains a separate source edition.

## Package structure and navigation

| Check | Full EPUB | Sample EPUB |
|---|---|---|
| ZIP integrity; first, uncompressed mimetype entry | Passed | Passed |
| XML documents parsed | 20 | 9 |
| Manifest resources, spine references, NCX identifier | Resolved and consistent | Resolved and consistent |
| Internal hyperlinks and resource references | 68 resolved | 24 resolved |
| Manuscript sections | 15 complete | 3 complete |
| Contents entries | 15 | 4, including continuation page |
| Source-reference links | All 5 | Backmatter outside sample scope |
| Title, credit, language, date, identifier, description | Checked | Checked |

The PDF has **44 pages**, **23 section bookmarks**, **14 contents-page links**, and **5 active research-source links**. Every contents label and destination matches its corresponding bookmark. All extracted text boxes fall within their page bounds. Source-link annotations were added without changing any page’s extracted text or rendered pixels; all 44 pages were compared with the visually reviewed PDF.

The final relative Markdown links are checked against both this release and the existing repository tree. Explicit contents anchors in BOOK.md are resolved. The public prose contains no private file-service identifiers or local workspace paths.

## Visual review

The PDF retains the source’s **7×10-inch** page design and embedded Nimbus Roman fonts. **All 44 page images were inspected individually at 1400×2000 resolution**, followed by the contact sheets. This includes every chapter opening, all revised passages, the epilogue ending, research references, edition note, and closing credits. No clipping, overlap, missing glyphs, or visibly missing sections was observed.

Two PDF chapter endings occupy sparse pages: page 12 holds the final two paragraphs of Chapter Two, and page 23 holds four short paragraphs ending Chapter Five. Their text is complete. These source-style page breaks were retained as a cosmetic pagination choice.

Both EPUBs were rendered with PyMuPDF/MuPDF 1.26.6 at a **600×800** viewport and **12-point** base font, producing **41 full-book pages** and **9 sample pages**. All 50 native page images and their contact sheets were inspected. The coordinate check found no text blocks outside their page bounds, using a 0.5-point tolerance.

No clipping, overlap, missing glyphs, orphaned chapter headings, or unreadable URLs was observed. All ten chapter openings have following text on the same page. All five research links render within the margins, including the long MIT URL. The sample’s complete Chapter One occupies local pages 6–8 and its continuation page follows on page 9.

One nonblocking pagination observation occurs in the full EPUB: page 27 contains only the final sentence of Chapter Seven, “Then the lights went out.” The sentence is complete and readable, with the next chapter beginning on the following page. This sparse page is specific to the reviewed reflow layout; no forced break was added to fit one viewport.

## Limits

- Official EPUBCheck was not available and was not run. The package, XML, navigation, text-comparison, and rendered-page checks above are the checks actually completed.
- Local rendering does not cover every ebook application or physical device. Reflowable pagination changes with screen size, font, and reader settings.
- The five scientific source checks are bounded editorial checks. They do not establish thren, certify an engineering procedure, or guarantee scientific novelty.
- The original Word manuscript retains its earlier wording and edition date. Read the Markdown, PDF, or EPUB for the public reading edition.

## File integrity

[MANIFEST.sha256](MANIFEST.sha256) identifies the distributed files. From this directory, `sha256sum -c MANIFEST.sha256` checks them. [RELEASE.json](RELEASE.json) records the edition, formats, and validation scope. The GitHub commit identifies the published revision.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
