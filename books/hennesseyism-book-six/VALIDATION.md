# Reading edition checks · December 13, 2026

- Read the complete public text, including the closing note. Checked the byline, fictional framing, chronology, chapter sequence and ending.
- Checked the six incoming files against their approved SHA-256 values. All matched before release editing. The [copy edit](EDITION_NOTES.md) affected one line on PDF page 15. A pixel comparison of all pages at 144 dpi isolated the change to that line. Only the chapter XML and Word document XML changed inside their respective packages.
- Compared the Markdown with text extracted from the Word paragraphs, all 18 PDF pages and full EPUB spine. The ordered letters and digits matched after NFKC normalization with case retained. This comparison omits punctuation, symbols and whitespace. No blank PDF pages were detected. The production review covered rendered pages.
- Matched the sample prologue and complete first chapter to the source. Confirmed distinct package identifiers. Resolved 32 full and 10 sample XHTML link and resource references, including fragment targets where present.
- Checked archive integrity, package metadata, manifest paths, XML parsing and reading order. Official EPUBCheck was unavailable. These checks do not certify EPUB conformance.
- Run `sha256sum -c MANIFEST.sha256` from the downloaded book directory to check every listed file.

These checks cannot establish rendering in every reader, physical-device compatibility, independent accessibility certification or retailer acceptance.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU 📚❤️🇺🇸
