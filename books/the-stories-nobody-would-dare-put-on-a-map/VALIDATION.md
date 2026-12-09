# Verification and limits

Checks performed on the actual public reading edition prepared December 8, 2026.

## Text and editorial checks

- Completed editorial readings of all ten stories, including the ending of each story.
- Accounted for all 213 story paragraphs and their original order, numbered 081–090.
- Confirmed exactly two changed story paragraphs against the original Word manuscript. EDITION_NOTES.md identifies both corrections: Iri’s singular pronoun and the removal of two demonstration stones before counting twenty.
- Independently compared the revised Markdown and EPUB text, including all original bold and italic emphasis. All ten endings are unchanged.
- Compared the complete story text extracted from the 34-page PDF with the revised reading text, after normalizing line wrapping and whitespace. This includes the intentional run-on sentence in story 081, which wraps within a word in the PDF. Every story matches.
- Confirmed the sample contains the complete first story. Its chapter XHTML is byte-for-byte identical to that chapter in the full EPUB. The sample’s edition note explicitly refers to the full collection.
- Checked the arithmetic examples: four groups of five give twenty, 02 represents two, and six flags on each of zero flagpoles give zero flags.
- Confirmed the distributed original Word manuscript is byte-for-byte identical to the recovered source: 52,378 bytes, SHA-256 51c953fc678cc0e33b4b1445ba5a7950adc8340879f34bbf0e08518d91c3e4bc.

## Structure and navigation

| Check | Full EPUB | Sample EPUB |
|---|---|---|
| ZIP integrity and first, uncompressed mimetype entry | Passed | Passed |
| XML documents parsed | 17 | 8 |
| Manifest, spine, and NCX identifier | Resolved and consistent | Resolved and consistent |
| Internal links and resource references | 54 resolved | 18 resolved |
| Complete story text | All ten stories | Complete first story |
| Title, byline, language, edition date, unique identifier | Checked | Checked |

The PDF has ten story bookmarks. Its 20 internal link annotations target the ten correct story-opening pages; wrapped contents entries can contain more than one annotation. The GitHub reading links use explicit story anchors. All 75 local links in the book pages and both updated repository indexes were checked against the release files and the existing repository tree.

## Rendered layout

The fixed reading PDF contains **34 pages** at six by nine inches. The full EPUB and sample were rendered with PyMuPDF/MuPDF 1.26.6 at a 600 × 800 viewport and 12-point base font, producing **24** and **6** pages respectively. EPUB page counts depend on reader settings.

All 64 rendered pages were screened on contact sheets. Individual images of 17 PDF pages, eight full-EPUB pages, and one sample page were also inspected, covering the cover, contents, all PDF chapter openings, long story titles, the unspaced opening sentence, Zero’s arithmetic, the final story, and closing credits. No clipped text, overlapping text, missing glyphs, unintended blank pages, or stranded story headings were observed. Programmatic text-box checks found no text outside page bounds.

Each story begins on a fresh PDF page, so several chapter-ending pages have substantial white space. Page 27 contains the final two lines of story 088. The cover is typeset text, with no illustration or embedded image dependency.

## Limits

- Official EPUBCheck was not available and was not run. The XML, package, link, content, and rendering checks above are the checks actually completed.
- This is local rendering review, not testing in every ebook application or on physical reading devices. No accessibility-conformance certification or measured reading-level claim is made.
- The archived Word manuscript is the unchanged source, so it retains the two passages corrected in the reading edition. Use the Markdown, EPUB, or PDF for the revised text.

## File integrity

MANIFEST.sha256 identifies the distributed files. From this directory, `sha256sum -c MANIFEST.sha256` checks them. RELEASE.json records format and source details. GitHub’s commit history identifies the published revision.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
