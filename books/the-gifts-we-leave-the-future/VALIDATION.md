# Verification and limits

Checks performed on the actual public reading edition prepared December 8, 2026.

## Editorial and content checks

- Read all ten stories, the reader invitation, five discussion prompts, and closing credit.
- Compared all 257 story paragraphs in the original Word manuscript and original EPUB after normalizing whitespace and Word line breaks; their story text agrees.
- Confirmed exactly three story edits in the public EPUB, as listed in EDITION_NOTES.md. The original story order and endings are retained.
- Compared the Markdown reading text with all fourteen revised EPUB reading sections and its title page; they match after whitespace normalization. A separate review also checked emphasized text.
- Confirmed that the sample contains the complete corrected first story. That story’s XHTML is byte-for-byte identical in the revised full EPUB and sample.
- Confirmed all six recovered original files remain unchanged. The public cover matches the original cover file.

## EPUB structure

| Check | Full EPUB | Sample EPUB |
|---|---|---|
| ZIP integrity | Passed | Passed |
| Required first, uncompressed mimetype entry | Passed | Passed |
| XML documents parsed | 21 | 11 |
| Manifest and spine references | Resolved | Resolved |
| Internal links and embedded resources | 73 resolved | 33 resolved |
| Title, byline, language, date, unique identifier, and NCX identifier | Checked | Checked |
| Reading text matches its Markdown source | Passed | Passed |
| Existing layout stylesheet and artwork | Unchanged | Unchanged |

The eleven story/question navigation links on the reading page resolve to headings in BOOK.md.

## Rendered layout review

Both revised EPUBs were rendered with PyMuPDF/MuPDF 1.26.6 at a 600 × 800 viewport and 12-point base font. This produced 27 full-edition pages and 8 sample pages.

All 35 rendered pages were visually screened on contact sheets. Ten selected pages were also inspected at full native size, covering the cover, title and contents pages, long headings, opening-story page break, questions, and closing credit. No clipping, overlapping text, visibly missing glyphs, or unintended blank pages were observed. Programmatic text-box bounds found no out-of-page text boxes. The image cover pages render visibly; their absence of extracted text does not indicate blank pages.

These page counts describe this particular reflow setting. They are not fixed page counts for the ebook.

## Limits

- Official EPUBCheck was not available in the environment, so it was not run on these revised files. The source handoff’s recorded EPUBCheck 5.4.0 result concerns the December 3 originals only.
- The local MuPDF review is not testing in every ebook application or on a physical Kindle, phone, or tablet. It does not establish accessibility conformance.
- The suggested ages 6–11 are an editorial family-reading range, not a measured reading level or classroom evaluation.
- No new Word or PDF edition is included in this release. The saved originals of those formats are preserved.

## File integrity

MANIFEST.sha256 identifies the distributed book files. From this directory, `sha256sum -c MANIFEST.sha256` checks them against that manifest. GitHub’s commit history records the exact published revision.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
