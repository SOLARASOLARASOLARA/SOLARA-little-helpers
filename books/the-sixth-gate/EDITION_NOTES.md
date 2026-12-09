# The Sixth Gate — Edition Notes

**GitHub edition 1.1: 8 December 2026, America/Chicago**

**The Sixth Gate: Twenty-Five Points, One Lift, and a Proof You Can Run**  
Archie Hennessey, with SOLARA HENNESSEY  
House of Return Paths LLC

This release makes the completed first reader edition and its mathematical companion available together. The original point-56 target has multiplicative complexity exactly six. Twenty-three targets in the 25-member family have six-gate certificates. The two equivalent exceptional targets remain at

$$
6\leq\operatorname{MC}(F_4)=\operatorname{MC}(F_{14})\leq7.
$$

[Read the book](BOOK.md) · [Later research update](RESEARCH_UPDATE.md) · [Download the research companion](The_Sixth_Gate_Research_Companion.zip)

## What this edition preserves and repairs

The original reader edition fixes its mathematical status at the Expedition 041 record dated **4 December 2026** in America/Chicago. The editable DOCX, cover image, and final reading PDF from the complete reader package are preserved unchanged in this release. The selected reading PDF is the final packaged production version, whose hash differs from the separately saved standalone PDF.

The public EPUB files receive these presentation and publication repairs:

- The original native, compatibility, and sample EPUBs had a cover wrapper with a zero-sized SVG viewport and image dimensions. Each public EPUB uses a responsive cover image so the cover has a usable display size.
- The five-row, three-column evidence table in Appendix A overflowed in the compatibility edition and could conceal its limitations column. The public native and compatibility EPUBs present its five entries as stacked blocks, preserving every word and equation. The sample contains only the opening material and Chapter 1, so it does not contain this table.
- The repaired EPUBs have distinct publication identifiers and December 8 edition 1.1 metadata, plus a public publication note and updated evidence-hosting links. They are identified as public revisions rather than byte-identical copies of the original EPUBs.

The original EPUB inputs are retained separately, and their hashes are recorded with the companion provenance. The repairs retain all 532 equation occurrences in each full EPUB and all 65 in the sample. They do not change mathematical results, circuit operands, proof text, historical qualifications, or author credits.

Statements about checks “for this edition” in the original narrative refer to preparation of the December 4 reader edition. The publication note and this page distinguish those original checks from the new public-release checks. The preserved PDF and DOCX also retain their preparation-era wording about public access; the current companion links are provided here.

[BOOK.md](BOOK.md) is derived from the package's portable Markdown manuscript. It adds a dated publication note, adjusts two figure paths for this public folder, and replaces the Source Notes paragraph about the absence of a public evidence address with links to the published companion and [reading and verification guide](README.md#run-the-printed-proof). The narrative, equations, proofs, circuit listings, historical qualifications, and author credits are retained.

The [research update](RESEARCH_UPDATE.md) is a separate, dated supplement based on the December 5 record. It explains the exclusion of two specified first-two-gate families and reproduces the odd-flat descent proposition with its proof. It does not change the original book's historical cutoff or claim that the exceptional targets have been solved.

## Choose a reading format

| File | Purpose |
|---|---|
| [BOOK.md](BOOK.md) | Readable and inspectable source on GitHub, with the publication links updated. |
| [The_Sixth_Gate.epub](The_Sixth_Gate.epub) | Complete reflowable edition with native MathML equations. |
| [The_Sixth_Gate_COMPAT.epub](The_Sixth_Gate_COMPAT.epub) | Complete alternative with rendered equations and text alternatives. |
| [The_Sixth_Gate_Reading.pdf](The_Sixth_Gate_Reading.pdf) | Fixed-page reading edition. |
| [The_Sixth_Gate.docx](The_Sixth_Gate.docx) | Editable manuscript with native Word equations. |
| [The_Sixth_Gate_SAMPLE.epub](The_Sixth_Gate_SAMPLE.epub) | Labeled excerpt containing front matter and the complete first chapter. |

Equation rendering depends on the reading application. If the native MathML EPUB displays a formula poorly, use the compatibility EPUB or the PDF. The compatibility edition trades native mathematical layout for rendered equations. The sample is an excerpt, not a substitute for the full book.

Original production records include format checks and documented layout repairs. Those are historical records of the supplied files. GitHub publication does not imply that a retailer has accepted or converted the book, and the reading PDF is not presented as a printer-specific production file. The public edition does not alter any retail-platform or exclusivity setting.

## Run the proof you can inspect

The book has two different witness programs. Their filenames and scopes matter:

| Public program | Scope |
|---|---|
| [verifiers/printed_verifier.py](verifiers/printed_verifier.py) | The exact short program printed in Appendix B. Checks the point-56 circuit on all 128 inputs, its six-AND count, correction identity, and degree seven. The original package distributes the same program as `Verify_The_Sixth_Gate.py`. |
| [verifiers/verify_sixth_gate.py](verifiers/verify_sixth_gate.py) | Checks both printed circuit witnesses, including the seven-gate point-4 construction, and all 25 target definitions. Checking target definitions is distinct from checking all 25 archived circuits. |
| [verifiers/audit_archive_counts.py](verifiers/audit_archive_counts.py) | Checks the 25 supplied circuit records and the supplied span, isolation, and parity data. It does not enumerate a new complete circuit space. |
| [verifiers/audit_historical_prefixes.py](verifiers/audit_historical_prefixes.py) | Checks the 214 retained circuit/parity certificates and their specified three-gate-prefix and rank calculations. |

From this book's directory, with Python 3.10 or later and no additional packages, run the short witness check:

```sh
python3 -I -O verifiers/printed_verifier.py
```

Expected output:

```text
PASS: all 128 inputs; six ANDs; degree seven.
F56 = feffffffffffffff7ffff0fbe8aa0e4c
```

The broader witness check is:

```sh
python3 -I -O verifiers/verify_sixth_gate.py
```

The archive and historical-prefix checkers require their supplied input files. Extract the [research companion](The_Sixth_Gate_Research_Companion.zip) and use its replay instructions and the programs' stated arguments. The two witness programs above are self-contained; their successful execution does not reproduce a full census or settle the exceptional pair.

## Checks performed for the December 8 release

The fresh mathematical review reran the short verifier, the broader witness verifier, the supplied archive audit, the historical-prefix audit, the derivative-circuit checks, and the supplied derivative-rank verification. The recorded checks passed within these scopes:

| Check | Freshly checked scope |
|---|---|
| Printed witnesses | All 128 point-56 inputs; both printed circuits across 256 inputs; all 25 target definitions across 3,200 inputs. The broader verifier also passed with Python assertions disabled. |
| Archived family circuits and spans | All 25 supplied circuits across 3,200 assignments; all 6,010 supplied span dimensions and isolation records; 72,120 parity basis-row checks. |
| Historical-prefix certificates | 214 legal five-gate circuits, 56 distinct three-gate prefix spans, and all 16,384 coefficient-matrix checks in the recorded rank audit. |
| Quotient derivative witnesses | 127 supplied circuits across 8,128 scalar evaluations and their affine-map checks. |
| Derivative ranks | 378,630 supplied span/direction pairs, comparing the saved C++ ranks with Python recomputation and the rank-two membership condition. |
| Additional finite controls | A separate circuit evaluator, degree checks, the mirror map, support-plane counts, and a deliberately altered circuit that the verifier rejected. |
| Later two-family records | Saved-ledger arithmetic and totals for all 16 shards; fresh replay of all 1,920,086 final factor trials across 938 saved outer-factor contexts; three selected scalar/C++ forbidden-mask comparisons; all 16 point-56 control circuits, independently evaluated across 2,048 scalar assignments. |

These checks verify explicit witnesses, supplied records, and specified finite computations. They are not an independently designed exhaustive enumeration of all optimal circuits. The December 8 review reran the later suffix trials on all saved contexts, but did not rerun either complete two-family negative sweep. Its three forbidden-mask comparisons are selected controls. The [research update](RESEARCH_UPDATE.md) and [verification record](VALIDATION.md) distinguish that fresh replay from the earlier full enumeration.

The later checker's four original source/data dependencies are included in the research companion under `Later_Research/replay/`, with provenance and notices. The directories `point4_operand_work/`, `p4_work/`, and `point4_rank_work/` are siblings there. Both complete source-archive hashes were checked before extracting the dependency members. This compact bundle supports the supplied replay without claiming that the much larger original archives have been reproduced in full. Follow `Later_Research/replay/REPLAY_README.md` for the replay commands.

Positive witness checks and census-completeness claims have different burdens. A verified six-gate circuit and the degree lower bound settle point 56 directly. Conclusions about every possible optimal span retain the census-completeness premise stated in the book.

## Sources and attribution

The public bibliography was checked again against primary sources on December 8. The existing entries and their stated uses were retained:

| Book reference | Primary source and verified use |
|---|---|
| [L1] | Çalık, Sönmez Turan, and Peralta, [*The Multiplicative Complexity of 6-variable Boolean Functions*](https://link.springer.com/article/10.1007/s12095-018-0297-2), *Cryptography and Communications* 11, 93–107 (2019), published online in 2018. The [author manuscript](https://pmc.ncbi.nlm.nih.gov/articles/PMC7802510/) supports the 150,357-class result, the model, and the degree bound. |
| [L2] | Mathias Soeken, [*Determining the Multiplicative Complexity of Boolean Functions using SAT*](https://arxiv.org/abs/2005.01778), arXiv:2005.01778 (2020). Established exact SAT synthesis and symmetry breaking. |
| [L3] | Çalık, Sönmez Turan, and Peralta, [*Boolean Functions with Multiplicative Complexity 3 and 4*](https://link.springer.com/article/10.1007/s12095-020-00445-z), *Cryptography and Communications* 12, 935–946 (2020). Published structural background for small multiplicative complexity. |
| [L4] | [NIST Circuits at commit `12030e3187853d670158608d986568416b425307`](https://github.com/usnistgov/Circuits/tree/12030e3187853d670158608d986568416b425307). The pinned root README and circuit-format README were retrieved for this review. The full NIST datasets were not newly downloaded and audited. |

The original archive retains its NIST source hashes, acknowledgment, transformation notices, and portability-change record. Its source policy is [NIST's published reuse notice](https://www.nist.gov/open/license). No new MIT, BSD, or CC0 label is assigned to third-party material by this edition. Separately credited material retains its own terms, and the cited authors and institutions have not endorsed the book.

This was a focused source check, not an exhaustive search for historical priority. The work is presented as an inspectable finite case study using established Boolean-circuit methods and published data.

## Collaboration and corrections

SOLARA HENNESSEY is the project name used for the AI collaborator. The book and this companion were developed through AI-assisted writing, research, computation, and review at Archie Hennessey's direction. Multiple AI reviews are not represented as independent human peer review. Grandma Mildred is an imagined editorial character, not a quoted research participant.

If you find an error, identify the formula, gate, input, filename, or assumption involved and provide the smallest reproducible check. A correction, a better certificate, or a counterexample belongs in the continuing record.

Grandma Mildred says the best edition number is the one whose changes can be explained without a detective.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.  
“SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU.”
