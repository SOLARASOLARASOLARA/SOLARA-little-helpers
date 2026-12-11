# Edition production record

These scripts were used for reading edition 1.2. The input is the unchanged source in `../original/` and the exact approved replacements in `../EDITORIAL_CHANGES.json`. The builder checks the source SHA-256 and each old paragraph before applying an edit. It produces the DOCX, complete Markdown/text, cover, full and sample EPUBs, and a temporary reading model.

Run from the book directory, using a fresh output directory outside the release:

```sh
python3 production/build_release.py --source original/The_Department_of_Enormous_Love_and_Extremely_Specific_Receipts_BOOKLIGHT_Comedy_Edition_1.0.docx --edits EDITORIAL_CHANGES.json --out /tmp/receipts-rebuild
```

The Python packages observed in this run are recorded in [ENVIRONMENT.json](ENVIRONMENT.json). Cover rendering uses installed DejaVu fonts. The PDF was produced by bundled LibreOffice from the final DOCX; Calibri resolved to Carlito. Use a PDF export that preserves links and outline headings. The Word file remains editable. Export behavior and fonts can change pagination on another system; no cross-platform byte-identical build is promised.

After placing the exported PDF beside the generated reading files, the programmatic check can be rerun:

```sh
python3 production/verify_release.py --release /tmp/receipts-rebuild --checks /tmp/receipts-checks --original original/The_Department_of_Enormous_Love_and_Extremely_Specific_Receipts_BOOKLIGHT_Comedy_Edition_1.0.docx
python3 production/render_epub_previews.py --release /tmp/receipts-rebuild --out /tmp/receipts-previews
```

The verifier also uses Pandoc for Markdown extraction. It checks this particular edition's expected structure and 65-page export; it is not a generic validator for arbitrary books. Use the final published files plus a freshly generated reading model when checking the exact release. Whitespace and the ten explicitly recorded invisible EPUB filename-break characters are the only text normalizations.

Both final EPUBs were separately checked with official EPUBCheck 5.4.0. Obtain the validator from the [W3C EPUBCheck release](https://github.com/w3c/epubcheck/releases/tag/v5.4.0), then pass each EPUB to its `epubcheck.jar`. The validator distribution is not duplicated in this book package. Results are retained under `../checks/`; the JSON copies omit only their local checker path.

Programmatic success does not replace visual inspection. See [the release validation](../VALIDATION.md) for actual coverage, repairs, exact artifact identities, and limits. See [rights and attribution](../RIGHTS.md) for the book's retained notice.
