# The Sixth Gate

*Twenty-Five Points, One Lift, and a Proof You Can Run*

**By Archie Hennessey, with SOLARA HENNESSEY**  
House of Return Paths LLC  
Original reader edition: December 4, 2026 · GitHub reading edition 1.1: December 8, 2026

<img src="cover.jpg" alt="Navy and gold cover of The Sixth Gate, with a binary-index board and point 56 lifted above it" width="280" />

Twenty-five points. One point to move. A gap in the answer only one gate wide.

This mathematical investigation follows a small, precisely defined Boolean-circuit problem through promising exclusions, a missed possibility, and a six-gate circuit that anyone can check. The story introduces XOR, AND, truth tables, and the difference between a search that found nothing and a proof that nothing can exist.

The central point-56 result is complete: six AND gates are necessary and sufficient in the book’s stated cost model. Twenty-three members of the lifted family have six-gate certificates. The point-4 and point-14 cases remain between six and seven in the supplied record.

## Read the book

| Format | What to choose |
|---|---|
| **[Read the complete book online](BOOK.md)** | Nine chapters, an epilogue, two mathematical appendices, a glossary, and the source map. |
| **[Download the reading PDF](The_Sixth_Gate_Reading.pdf?raw=1)** | The 86-page fixed-layout reader edition, with the equations set on the page. |
| **[Download the native-math EPUB](The_Sixth_Gate.epub?raw=1)** | Reflowable text with MathML equations; use a reader with MathML support. |
| **[Download the compatibility EPUB](The_Sixth_Gate_COMPAT.epub?raw=1)** | The same complete book, with equation images and text alternatives. |
| [Download the opening sample](The_Sixth_Gate_SAMPLE.epub?raw=1) | The original sample, with native MathML. |
| [Download the Word edition](The_Sixth_Gate.docx?raw=1) | The preserved editable reader document with native Word equations. |

Start with Chapter 1 for the investigation, Chapter 6 for the six-gate construction, or Appendix B to run the printed verifier. No programming background is needed to begin reading.

## Run the printed proof

Python 3.10 or later; standard library only. Download the [printed verifier](verifiers/printed_verifier.py) or clone the repository and run these commands from this book’s folder:

```sh
python3 verifiers/printed_verifier.py
python3 verifiers/verify_sixth_gate.py --json
```

The first program is the original `Verify_The_Sixth_Gate.py`, supplied under the `printed_verifier.py` name used in Appendix B. The second is the longer companion program used in Appendix A. Both files are preserved byte for byte.

| Program | Scope |
|---|---|
| [printed_verifier.py](verifiers/printed_verifier.py) | Evaluates the printed point-56 circuit on all 128 inputs, its correction identity, and degree seven. |
| [verify_sixth_gate.py](verifiers/verify_sixth_gate.py) | Checks both printed witnesses, including the seven-gate point-4 upper bound, and the family’s target definitions. |
| [audit_archive_counts.py](verifiers/audit_archive_counts.py) | Checks all 25 supplied circuit records, 6,010 supplied spans, isolation counts, and parity records. Requires the research companion. |
| [audit_historical_prefixes.py](verifiers/audit_historical_prefixes.py) | Checks 214 earlier certificates and the specified 56-prefix classification. Requires the research companion. |

**[Download the research companion](The_Sixth_Gate_Research_Companion.zip?raw=1)** for the original Expedition 038 and 041 archives, historical claim excerpt, source manuscript, later two-family evidence, retained production receipts, and current check outputs. Its `README.md` gives exact extraction and replay commands. Checks of supplied records do not establish that a circuit census enumerated every possible case.

## The later research

The [separate December 5 update](RESEARCH_UPDATE.md) explains the exclusion of two specified first-two-gate families for the point-4 target and includes a self-contained statement and proof of the odd-flat argument.

Those are restricted-family results. The unrestricted point-4 and point-14 questions remain open in the supplied record. The [verification record](VALIDATION.md) distinguishes freshly executed checks from preserved historical reports.

## About this release

This release repairs the EPUB cover markup and presents one wide appendix evidence table as five stacked entries, preserving its claims, equations, and limitations. The original Word document, cover image, and canonical reading PDF are unchanged. Their December 4 edition statements describe the original preparation; the accompanying evidence is now provided here. The public EPUBs and online Markdown add a publication note and working evidence links. [Edition notes](EDITION_NOTES.md) record the changes and file identities.

The manuscript and computational review were developed through AI collaboration at Archie Hennessey’s direction. Executable certificates and explicit assumptions are the evidence; no independent human peer review or worldwide priority claim is made. [Sources and rights](RIGHTS.md) preserve the author credits and third-party provenance.

If you find an error, identify the chapter, formula, point, or gate, and show the counterexample or failed check. A precise correction is a gift to the next reader.

Grandma Mildred says six gates are enough, provided Harold has remembered which one leads to breakfast.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
