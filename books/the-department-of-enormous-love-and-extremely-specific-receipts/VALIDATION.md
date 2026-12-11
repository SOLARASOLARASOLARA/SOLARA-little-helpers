# Verification and limits — reading edition 1.2

Checked December 11, 2026. This record concerns the exact artifacts fingerprinted by `RELEASE.json` and `MANIFEST.sha256`. The public journal separately records the revision actually observed after publication.

## Complete book and editorial review

The edition contains 22 chapters, the complete epilogue, four appendices, and the original closing. Two full source readings informed twelve documented paragraph replacements. These are correlated AI reviews using the same model, not independent human sign-off. The unchanged original is 76,904 bytes with SHA-256 `6317b2e84fcf19c70312cac0f4067ab137c526f934273d27ebd0df6783ea4f97`.

The full reading text has 12,705 whitespace-delimited words excluding navigation. The narrative has 11,013 words excluding headings, or 11,246 including them. The separate sample contains the first two complete chapters, 1,072 narrative words excluding headings, and supporting opening matter. These counts were recalculated for this rebuild; the unavailable 1.1 package was not used or compared.

The repaired Word body matches the approved source paragraph sequence. Markdown, plain text, PDF, and both EPUB reflows contain their expected paragraphs in order, including the final lines. Both original sharing notices remain. The full EPUB adds ten invisible U+200B break opportunities after underscores in one deliberately long comic filename. Text checks normalize whitespace and these declared layout characters; they do not disregard changed narrative wording. See [the programmatic receipt](checks/production_verification.json).

## Word and PDF

The final PDF has **65 pages**, each 8.5 by 11 inches. All 65 pages of the LibreOffice-rendered Word document and its matching PDF were visually inspected as individual 110 dpi images at readable magnification. The [pages 1–33 record](checks/visual_review_pages_1_33.json) and [pages 34–65 record](checks/visual_review_pages_34_65.json) retain the coverage and page-image hashes.

The review found and repaired crowded two-digit numbering on Appendix D's page 64. That page was reinspected; the other 64 page images remained byte-identical to the reviewed version. Earlier production changes converted 29 break-only source paragraphs to breaks before the same headings and tightened local spacing in chapters 1, 7, 8, 18 and Appendix A to remove sparse overflow. No text was cut. Some short chapter-ending pages remain as part of the original spacious layout.

There are 33 working internal contents links and 47 PDF outline entries. Word retains Calibri style declarations; the renderer used Carlito. This is not a native Microsoft Word rendering test or a certified print-ready edition.

Final DOCX SHA-256: `bce5098c36f0d04ccce78c280be8084a67f8ca36467fb1e4732bd3786fa6f689`.  
Final PDF SHA-256: `ca99d97502247f39fa9e16ce5043fd2cedc4f3b99ad2ccb6fade1006ffe63c52`.

## EPUBs

**Official EPUBCheck 5.4.0 passed both exact final EPUB files: zero fatal errors, errors, warnings, and informational diagnostics.** The [full report](checks/epubcheck_full.json), [sample report](checks/epubcheck_sample.json), and matching text logs are retained. Their public JSON copies replace only the local checker path with its filename. The sample log also contains a Java performance-data lock warning; EPUBCheck itself reported no diagnostics and completed successfully.

The full package has 32 spine documents and 35 navigation targets. The sample has seven spine documents and six navigation targets. Both have EPUB3 navigation and NCX fallback. All checked internal resource links and fragment destinations resolve. The sample title and visible opening say SAMPLE, and its package identifier differs from the full edition. Both packages retain the exact source authors and publisher House of Return Paths LLC.

Both entire EPUBs were reflowed and checked for ordered text at 390 × 844 with 16-point base text and 900 × 1200 with 20-point base text, using MuPDF. Representative title, contents, chapter, long-filename, appendix, sample-ending, and closing views were visually reviewed. This is not a claim of visually inspecting every EPUB page. At the larger setting, Appendix D rule 21 flows to the next page; the text is complete. See the [visual-preview record](checks/epub_visual_review.json).

Full EPUB SHA-256: `07466e959c410493af817b8b19640476ecc333477b5417920e716e1887ed1bc5`.  
Sample EPUB SHA-256: `f3d53a9eb90ed4c0de97f7471cd64d234da294c6b1e7dc3aea314d35f9e2394e`.

## Cover, metadata, and scope

The cover is a visually reviewed 1600 × 2560 RGB JPEG with original typographic design. The source byline, authorized publisher, edition/date distinction, and BOOKLIGHT brand were checked. The metadata and plain-text upload sheet name unselected retailer fields; no ISBN, sale, retailer submission, acceptance, formal accessibility certification, or independent human review is claimed.

The source's fictional harbor outcomes are not real experimental evidence. The [edition notes](EDITION_NOTES.md) explain the technical hash-language correction and the distinction between source, rebuild, and publication dates. The [rights note](RIGHTS.md) preserves the actual sharing statement and limits the available retailer-history review.

## Public verification and production record

The existing Library Operations verifier checks the final catalog, manifests, exact file inventories and artifact fingerprints. Publication is recorded only after the remote commit and its files have been read back. The [public journal](../../library-ops/events.jsonl) retains that later observation; a prepared package or successful upload alone is not the observation.

The [production scripts and instructions](production/README.md) preserve the source-to-edition process. The operations verifier's code was not changed for this release; no new claim of rerunning its historical 29-test suite is made. See the [connector recovery guide](../../library-ops/CONNECTOR_TRANSPORT.md) for the tested upload route and the remaining distinction between interactive and scheduled access.
