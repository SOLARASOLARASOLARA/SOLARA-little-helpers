# Verification and limits

Checks performed on public reading edition 1.0, prepared December 9, 2026.

## Editorial review

The entire manuscript received two editorial readings, including all ten stories, every ending, front matter, the invitation, and closing credit. One necessary continuity clarification adds “of the crater” to Bronty’s first bite. The date and edition label were updated separately. [EDITION_NOTES.md](EDITION_NOTES.md) records all three changed paragraph positions and their exact wording.

This collection is fiction. Its impossible devices, worlds, and events are narrative inventions; this publication makes no claim to tested scientific or educational outcomes.

## Source and text preservation

- The original Word manuscript is preserved byte-for-byte: **1,857,263 bytes**, SHA-256 `ef21aaffadd356da67eaa6d9e2ee875af558c525e7cd76524748dad18e82b703`.
- The working copy contains the same **440 paragraph positions**. Only **P5, P8, and P78** have changed text. Every other paragraph’s XML is unchanged, and every DOCX package part except the main document XML remains byte-identical.
- The complete conversion model was compared against each Word section in order: the about page, invitation, all ten stories, and closing credit. All **13 sections** match. The complete Markdown and full EPUB match that text, allowing only whitespace and equivalent Unicode normalization.
- All **30 italic spans** match their Word source text and emphasis, including clock instructions, notebook captions, jar labels, materialized words, signs, and the school letter.
- The ten stories contain **8,110 narrative words**, including the three-word clarification. Counts exclude headings, contents, and front/back matter.
- The sample contains the complete about page, invitation, and **all 722 words of the first story**. Those three section XHTML files are byte-identical to their counterparts in the full EPUB. A separate continuation page links to the full collection.
- Both EPUBs and the distributed cover contain the same original **1600×2560-pixel JPEG**, also embedded in the original Word manuscript. Its SHA-256 is `1b1a5d25846fc770cd7540fb90572c5864a86df792c9451aede76e3d30b5f5c6`.

## Structure and navigation

| Check | Full EPUB | First-story sample |
|---|---|---|
| ZIP integrity; first, uncompressed mimetype entry | Passed | Passed |
| XML documents parsed | 19 | 10 |
| Spine documents | 16 | 7 |
| Complete stories | 10 | 1 |
| Contents entries | 13 | 4 |
| Internal links and resource references | 65 resolved | 29 resolved |
| Full section text and meaningful emphasis | Passed | Passed |
| Original cover, accessible SVG title, and manifest properties | Checked | Checked |
| Fresh identifier, author, collaborator, printed publisher, language, and date | Checked | Checked |
| NCX, manifest, and spine references | Consistent | Consistent |

Both new identifiers differ from those of the supplied source EPUBs. The sample and full edition also have distinct identifiers. The EPUB metadata identifies Archie Hennessey as creator and SOLARA HENNESSEY as AI collaborator, retaining the manuscript’s printed publisher credit.

The PDF retains **36 pages**, the source’s page geometry, **14 bookmarks**, and **ten contents links**. All ten actual contents-link destinations match the corresponding story bookmarks. The complete PDF text matches all Word paragraphs after excluding only page-number footers and normalizing whitespace. Every text block falls within its page bounds.

Relative Markdown links are checked against the new files and the existing repository tree. Explicit book-section anchors resolve. Public prose is checked for accidental private file identifiers and workspace paths.

## Visual review

Every one of the final PDF’s **36 native page images** was inspected, along with **three contact sheets**. The images measure **1332×2002 pixels**, with nominal **222 dpi** metadata. The cover, title and edition pages, contents, all story openings and endings, italic passages, and closing credit were reviewed. No clipping, overlap, missing glyphs, or unintended blank pages was observed.

One nonblocking pagination observation is retained: the ghost story begins near the foot of PDF page 17. Its complete two-line heading and complete first sentence stay together, and the story continues clearly on page 18. No heading stands alone and no text is lost.

The full and sample EPUBs were rendered locally with PyMuPDF/MuPDF at a **600×800** viewport and **12-point** base font. They produced **30 full-book pages** and **9 sample pages**. All **39 native images** and **4 contact sheets** were inspected. The cover fits on one page, and the final story ending, full closing credit, first-story ending, and sample continuation page were checked. No blocking visual defect remains.

Nonblocking observations in that local layout:

- The page opens with the short continuation “to the tree.” from the final paragraph on page 11. It remains legible and continuous; this is ordinary viewport-dependent reflow.

## Limits

- Official EPUBCheck was not available and was not run. The ZIP, XML, metadata, complete-text, emphasis, navigation, resource, and visual checks above are the checks completed.
- Local rendering does not cover every ebook application or physical device. Reflowable pagination changes with screen size, font, and reader settings.
- December 9, 2026 identifies this public reading release. The preserved source labels its first review edition December 3, 2026.

## File integrity

[MANIFEST.sha256](MANIFEST.sha256) identifies the distributed files. From this directory, `sha256sum -c MANIFEST.sha256` checks them. [RELEASE.json](RELEASE.json) records the edition, formats, and validation scope. The GitHub commit identifies the published revision.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
