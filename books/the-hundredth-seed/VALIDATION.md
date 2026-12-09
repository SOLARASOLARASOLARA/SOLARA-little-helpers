# Verification and limits

Checks performed on the actual public reading edition prepared December 8, 2026.

## Text and editorial checks

- Completed editorial readings of all ten stories, including the ending of each story.
- Accounted for all 339 story paragraphs and their original order, numbered 091–100.
- Confirmed exactly six changed story paragraphs against the original Word manuscript. EDITION_NOTES.md identifies every correction.
- Independently compared the revised Markdown and EPUB text, including italics and the four separate recipe lines. The same emphasis is retained; the encrypted inscription is corrected within its existing italic span.
- Compared the complete story text extracted from the 41-page PDF with the revised reading text, after normalizing line wrapping and whitespace. Every story matches.
- Confirmed the sample contains the complete first story. Its chapter XHTML is byte-for-byte identical to that chapter in the full EPUB.
- Checked the cipher’s selected-letter substitutions and confirmed WSP CMSS decodes to OLD MILL. Intentional misspellings remain intact.
- Confirmed the distributed original Word manuscript is byte-for-byte identical to the recovered source: 58,228 bytes, SHA-256 b3748cda027e5dbaee4be01ca69b0caa37c4791a7c5252ef7cb7696003155fa5.

## Structure and navigation

| Check | Full EPUB | Sample EPUB |
|---|---|---|
| ZIP integrity and first, uncompressed mimetype entry | Passed | Passed |
| XML documents parsed | 17 | 8 |
| Manifest, spine, and NCX identifier | Resolved and consistent | Resolved and consistent |
| Internal links and resource references | 54 resolved | 18 resolved |
| Complete story text | All ten stories | Complete first story |
| Title, byline, language, edition date, unique identifier | Checked | Checked |

The PDF has ten story bookmarks. Its 21 internal link annotations target the ten correct story-opening pages; wrapped contents entries can contain more than one annotation. The GitHub reading links use explicit story anchors. Local links in the book pages and both updated repository indexes were checked against the release files and the existing repository tree.

## Rendered layout

The fixed reading PDF contains **41 pages** at six by nine inches. The full EPUB and sample were rendered with PyMuPDF/MuPDF 1.26.6 at a 600 × 800 viewport and 12-point base font, producing **26** and **6** pages respectively. EPUB page counts depend on reader settings.

All 73 rendered pages were screened on contact sheets. Individual images of 17 PDF pages, eight full-EPUB pages, and one sample page were also inspected, covering the cover, contents, long story titles, cipher clues, garden continuity correction, story endings, and closing credits. No clipped text, overlapping text, missing glyphs, unintended blank pages, or stranded story headings were observed. Programmatic text-box checks found no text outside page bounds.

Each story begins on a fresh PDF page, so several chapter-ending pages have substantial white space. The ebook’s paragraph spacing was adjusted to avoid the mostly empty continuation pages seen in its first local render. The cover is typeset text, with no illustration or embedded image dependency.

## Limits

- Official EPUBCheck was not available and was not run. The XML, package, link, content, and rendering checks above are the checks actually completed.
- This is local rendering review, not testing in every ebook application or on physical reading devices. No accessibility-conformance certification or measured reading-level claim is made.
- The archived Word manuscript is the unchanged source, so it retains the six passages corrected in the reading edition. Use the Markdown, EPUB, or PDF for the revised text.

## File integrity

MANIFEST.sha256 identifies the distributed files. From this directory, `sha256sum -c MANIFEST.sha256` checks them. RELEASE.json records format and source details. GitHub’s commit history identifies the published revision.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
