# Reading edition checks · December 14, 2026

- Read the complete public text, including the closing note. Checked the byline, fictional framing, chronology, chapter sequence and ending.
- Checked the six incoming files against their approved SHA-256 values. All matched before release editing. The [continuity edit](EDITION_NOTES.md) changed only the relevant chapter files inside each EPUB and document XML in Word. A pixel comparison at 144 dpi isolated changes to six lines on pages 2 and 15 of the 17-page PDF. The EPA guide link was checked separately from the visible text in the online edition, Word, PDF and full EPUB.
- Compared the Markdown with text extracted from the Word paragraphs, all 17 PDF pages and full EPUB spine. The ordered letters and digits matched after NFKC normalization with case retained. This comparison omits punctuation, symbols and whitespace. No blank PDF pages were detected. The production review covered rendered pages.
- Matched the sample prologue and complete first chapter to the source. Confirmed distinct package identifiers. Resolved 34 full and 10 sample XHTML link and resource references, including fragment targets where present.
- Checked archive integrity, package metadata, manifest paths, XML parsing and reading order. EPUBCheck 5.4.0 reported zero fatal errors, errors, warnings or informational messages on both the full ebook and the sample.
- Run `sha256sum -c MANIFEST.sha256` from the downloaded book directory to check every listed file.

These checks cannot establish rendering in every reader, physical-device compatibility, independent accessibility certification or retailer acceptance.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU 📚❤️🇺🇸
