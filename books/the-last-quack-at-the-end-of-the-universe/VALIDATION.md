# Verification and limits

Checks completed for **public reading edition 1.0**, prepared December 9, 2026.

## Editorial scope

The entire actual source received two editorial readings, covering the opening note, all 21 chapters, the complete roast, the farewell, Wednesday’s aftermath, and the original endmatter. The only narrative correction places an already returned sofa inside the van when it speaks again. The timeline, rental count, cancellation conditions, and complete ending were reviewed. [EDITION_NOTES.md](EDITION_NOTES.md) records the correction and the separate metadata and layout changes.

These were AI-assisted readings using the same model family. Multiple passes provide useful coverage, but they are not independent human editorial certification. This release preserves the story’s strong language and irreverent humor.

## Source and complete-text checks

- The preserved source Word file is **95,615 bytes**, SHA-256 `16b6495e562544ca2cb5c66318ca480553349450f95b5eddad487a0bdd6b5cc1`. The original copy in this release is byte-identical to the selected source.
- All **2,416 original Word paragraph positions** are accounted for. The only story wording change is original paragraph 1696; original paragraph 12 records the separate source and public-edition dates. Twenty-one contents entries were recomputed, and two closing credit paragraphs were appended.
- All paragraph XML outside the declared text, contents, and spacing changes remains unchanged. The only modified Word package parts are `word/document.xml` and `word/styles.xml`.
- All **2,414 nonempty reading Word paragraphs** match an independent Pandoc parse. The complete Markdown and EPUB section text and meaningful emphasis match the corrected Word after the documented replacement of static contents with chapter navigation. Dialogue, printed notices, short punch lines, the source note, and the ending remain present.
- The **21 narrative chapters contain 20,259 words**. Counts are whitespace-separated words, excluding headings, front matter, and endmatter.
- The sample contains the first **two complete chapters, 1,795 narrative words**, with opening matter and a separate continuation page. Its opening note and two chapter XHTML files are byte-identical to the corresponding full-EPUB sections.
- The entire PDF body and front matter match the corrected Word text. The comparison removes repeating running headers and known page labels, normalizes equivalent Unicode forms and whitespace, removes discretionary soft hyphens, and rejoins the existing hyphen at the two observed wrapped words “thirty-five” and “off-duty.” No other text difference was accepted.

## Package, metadata, and navigation

| Check | Full EPUB | Opening sample |
|---|---|---|
| ZIP integrity and first uncompressed mimetype entry | Passed | Passed |
| XML, manifest, spine, resources, and navigation | Passed | Passed |
| Spine documents | 25 | 6 |
| Complete chapters | 21 | 2 |
| Chapter contents entries | 21 | 2 |
| Internal resource and link targets | 100 resolved | 24 resolved |
| Complete selected text and meaningful emphasis | Passed | Passed |
| Separate identifier, date, language, and creator metadata | Checked | Checked |

The sample’s sole external link points to the complete book’s GitHub folder. Both ebooks use the source’s typographic title treatment. The displayed joint byline is preserved; the two creator fields are documented in [edition notes](EDITION_NOTES.md).

The PDF has **104 physical pages**, **25 bookmarks**, and **21 clickable contents destinations**. All 21 printed page references match the final chapter starts. The first four pages are unnumbered; printed body pages run from 1 through 100. Navigation additions preserve every rendered page’s text and pixels. Text bounds remain within the pages.

The Word source specifies a 6-by-9-inch layout. The local PDF export measures approximately **432 by 649.16 points**, so this file is described as a reading PDF rather than as a certified exact-trim print interior. Native review images measure **576 by 866 pixels**. The original body type remains 12 points; the documented local leading adjustments keep five chapter endings with their preceding text.

## Visual review

All **104 final PDF page images** were opened individually at their native size. Coverage includes front matter, both contents pages, every chapter opening and ending, the sofa correction, the long roast, the farewell note, Wednesday’s conclusion, and the final credit page. No blocking clipping, overlapping text, missing glyphs, or problematic isolated headings were observed. Recorded image hashes were checked against all 104 final images, with each page covered exactly once across the assigned reviews.

The full EPUB and sample were rendered with **MuPDF**, at a **600-by-800-pixel viewport** and **12-point base font**. Every rendered page was inspected individually: **103 full-book pages** and **12 sample pages**. Artifact hashes bind those reviews to the EPUB files in this release. No blocking clipping, overlap, missing glyph, or missing section was observed.

One nonblocking pagination limitation remains: at this exact EPUB viewport, full-book page 33 carries a single-line chapter-ending continuation. The text remains complete and readable. EPUB pagination changes with the reading application, screen, and font settings. The fixed PDF endings were separately repaired and checked.

## Integrity and scope

Relative Markdown targets are checked against the new files and the captured existing repository tree; explicit chapter anchors are checked against the complete online text. Root catalog and README changes are exact insertions, preserving the earlier entries. Public prose is checked for accidental private document IDs and workspace paths.

[MANIFEST.sha256](MANIFEST.sha256) lists every other distributed file in this book folder. Run `sha256sum -c MANIFEST.sha256` from this directory to compare the files with that manifest. [RELEASE.json](RELEASE.json) records the source identity, edition, changes, and artifact fingerprints. Git history identifies the published revision; the separate [operations journal](../../library-ops/README.md) distinguishes prepared artifacts from actual publication observations.

**Official EPUBCheck was unavailable and was not run.** The completed checks are the package, resource, navigation, metadata, complete-text, emphasis, and visual checks described above. No retailer acceptance, print certification, accessibility certification, physical-device coverage, or compatibility with every ebook reader is claimed.

This is a fictional comic novella. Its impossible physics, cosmic institutions, and perfect-ending service do not establish a real technical result. The source’s opening fictional-character disclaimer is retained. No retailer upload or new book license is part of this GitHub reading release.

Kevin asked whether “probably complete” was a checksum. The duck said no.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

“SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU”
