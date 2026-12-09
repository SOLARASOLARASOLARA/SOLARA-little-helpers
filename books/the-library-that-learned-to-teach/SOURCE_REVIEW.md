# Source Review

## The Library That Learned to Teach

**Release date:** December 8, 2026  
**Edition:** Public reading edition 1.0

## What this review establishes

The release's research review checked the five public sources below and compared the manuscript's internal research claims with the recovered SOLARA project records. The internal numerical statements match those records. The reading edition makes two related wording changes about appliance-test outcomes, recorded below, and preserves the original Word manuscript unchanged.

**Source verification and experiment execution are different activities.** This review read sources, inspected archive members as data, counted saved score rows, compared copied records, and calculated hashes. It did not run historical laboratory scripts, repeat the experiments, conduct an external-model evaluation, or measure whether this book improves learning. The book's story, exercises, and worked examples remain teaching material whose effectiveness has not been established by those earlier project results.

This is editorial and source review within the same AI-assisted production workflow, not independent audience testing or an independently witnessed experiment. The original manuscript itself states these limits.

## Five public sources

These sources support specific, bounded statements in the research notes. Their prose is not reproduced here.

| Book reference | Public source consulted | What it supports in this edition | Limit retained |
|---|---|---|---|
| Footnote 1 | Brown, Tom B., et al. (2020), [*Language Models are Few-Shot Learners*](https://arxiv.org/abs/2005.14165), arXiv:2005.14165 | The paper describes using text instructions and examples in context without gradient updates during the described few-shot evaluation. | It does not test this book, establish that a particular instructional format works for every model, or show that reading the book changes model parameters. |
| P1025; footnote 11 | Pashler, Harold, et al. (2007), [*Organizing Instruction and Study to Improve Student Learning*](https://ies.ed.gov/ncee/wwc/PracticeGuide/1), NCER 2007-2004, recommendations 2, 4, and 7 | The human-learning practice guide provides background for the book's use of explanations, worked examples, practice, and questions about reasoning. | The cited evidence concerns human learning in the settings reviewed. Applying a related structure to AI readers is a proposal here, not a demonstrated AI benefit. |
| P1026; footnote 12 | Liu, Nelson F., et al. (2024), [*Lost in the Middle: How Language Models Use Long Contexts*](https://aclanthology.org/2024.tacl-1.9/), *Transactions of the Association for Computational Linguistics* 12:157–173; [DOI 10.1162/tacl_a_00638](https://doi.org/10.1162/tacl_a_00638) | The tested question-answering and key-value retrieval tasks showed performance differences associated with where relevant material appeared in the context. | This is evidence about the evaluated models and tasks. It supplies neither a universal page limit nor a guarantee about current systems. Clear lesson purposes and local context are editorial choices informed by it. |
| P1027; footnote 13 | Gil, Yolanda, and Simon Miles, editors (2013), [*PROV Model Primer*](https://www.w3.org/TR/prov-primer/), W3C Working Group Note | The primer explains provenance through entities, activities, agents, and their relationships, providing a technical counterpart to the book's source-tracing questions. | Describing where a record came from does not by itself establish that every claim in it is true. The claim and the supporting evidence still need examination. |
| P1028; footnote 14 | NIST, [*Digital Signature* glossary entry](https://csrc.nist.gov/glossary/term/digital_signature), including its FIPS 186-5 definition | Properly implemented digital signatures can support checking signature origin and data integrity. | That assurance does not automatically establish every event described by the signed text. This book provides no cryptographic implementation or certification. The original note's December 2, 2026 consultation date is preserved; this release's source review is dated above. |

## Internal project sources and recorded claims

The internal sources are author-supplied reports, teaching material, synthetic fixtures, and audit packages. They are not independent peer-reviewed publications. Their dates, results, and experimental conditions are reported as recorded, with the limits retained.

The review covered the research discussion, internal source list, and **footnotes 2–10**. The source manuscript contains 14 substantive footnotes; the remaining five correspond to the public sources above. Paragraph identifiers such as **P1017** are zero-based paragraph indexes of the recovered Word manuscript, not printed page numbers. Audit labels **S00–S11** below are local labels whose filenames and hashes appear in the appendix.


| Manuscript location | Source and specific record | Finding |
|---|---|---|
| P1008, P1044; footnote 2 | **S01**, “Mission,” “Eight required sections,” and “What we have now” | The draft explicitly calls itself an experimental design, not a ratified or independently validated standard. Its eight sections are discovery, orientation, inputs, procedure, examples, verification, boundaries, and handoff. It states that a live three-model study, publisher authentication, and security certification were not completed. **Supported.** |
| P1010, P1045; footnote 3 | **S02**, Lessons 1–6 and “The Capstone” | The earlier course teaches reader promise, structure, scenes, instructional prose, revision, and accurate completion reporting, followed by a short finished-book capstone. The book's description of the source sequence is accurate. This audit does not make an effectiveness claim for either course. **Supported.** |
| P1012, P1046; footnote 4 | **S03**, “Actual local measurements,” failures T40/T43/T44, and “Threat model and limitations” | The report is **Laboratory 004**. It identifies false abstentions for “Write a book about email security,” “Summarize a recipe for a book club meeting,” and “Draft an email about publishing my book,” caused by competing topic/intent triggers. It calls the engine rule-based and the measurements in-sample. **Supported.** |
| P1013–1014, P1047; footnote 5 | **S04**, “Provenance and experimental boundaries,” the 20-case results table, and “Stress challenge” | Laboratory 006 reports **20/20** expected decisions on the supplied Chinese development cases with the key visible during rule writing, then **11/24 correct and 13/24 wrong** on later developer-authored stress phrasings. English renderings and bilingual agreement are explicitly not independent observations. No external model API was called. **Supported.** |
| P1016, P1048; footnote 6 | **S05**, “Implementation,” “Observations,” and “Failures and threat boundaries” | Laboratory 012 describes actual local reads of synthetic text-bearing fixtures and PNG bytes. It explicitly says the program inspected image geometry but **did not read the image's visible ingredient words**. The report also discloses simple rules, developer-authored tests, and no independent holdout. **Supported as a report of these operations and limits.** |
| P1017, P1049; footnote 7 | **S06**, `audit/REVEAL_ANALYSIS.md`, `audit/metrics.json`, `audit/scored_cases.json`, `audit/scored_cases.csv`, and `audit/revealed_key_normalization.json`; preserved original predictions and fixtures | Independent row tallies give **24/24 correct inspection decisions**, **20/24 claim-specific responses**, and **22/24 task-family matches**. Actual fixture inspection occurred in **18 cases**; six correctly lacked accessible supporting evidence. Cases **3 and 15** wrongly extract the same negated Chinese fixture sentence as a fourth commitment. Cases **8 and 20** inspect appliance outcomes but return `uncovered` without reporting both outcomes. Locally reconstructed fixtures and post-reveal qualitative mapping are explicitly disclosed. **Supported; the accepted wording correction is recorded below.** |
| P1018, P1050; footnote 8 | **S07**, `audit/REVEAL_ANALYSIS.md`, `audit/SCORED_CASES.json`, preserved original predictions, and original research report | Independent comparisons give **28/28 task-family matches** and **28/28 conclusion matches**. All 28 cases pass their recorded applicable checks; specialized dimensions have smaller denominators. The report calls the grammar narrow/hard-coded, discloses visible requests, and identifies the detailed mapping as post-reveal. A frozen broad rubric does not make the later detailed mapping prospective. **Supported.** |
| P1021–1022, P1051; footnote 9 | **S08**, `AUDIT_REPORT.md`, `CASE_BY_CASE.json`, `METRICS.json`, and `FROZEN_PREDICTIONS_UNCHANGED.json` | All **16** stored predictions abstain. Independent classification tallies give **12 unnecessary**, **2 justified**, and **2 incomplete missing-input explanations**. Cases 8 and 16 fail to identify absent obligation records specifically. These are post-reveal audit classifications, not an independent semantic model evaluation. **Supported.** |
| P1021–1023, P1052; footnotes 9–10 | **S09**, `AUDIT_REPORT.md`, `CASE_SCORES.json`, `SUMMARY.json`, and `ARM_A_FROZEN_PREDICTIONS_UNCHANGED.json` | All **16** stored Arm A predictions abstain; **12** are marked unnecessary. Four appropriately withhold world-level conclusions, while cases 8 and 16 do not explain the missing obligation records. **Arms B and C are NOT RUN; manual benefit is NOT MEASURED.** **Supported.** |
| P1023, P1053; footnote 10 | **S10**, `README.md`, `GORK_STAGE_C_HANDOFF.md`, `audit/STAGE_B_REPORT.md`, input records, paired payloads, execution status, and Stage A human manual | The archive contains **24** input cases and **48** prepared payloads: **24 B without the manual and 24 C with it**. Every stored payload is marked **UNRUN**. Each B/C pair has identical user text; C appends the same frozen manual to the baseline system text. The records explicitly report **0 model responses** and **no measured manual effect**. The human manual teaches grounded commitment extraction. **Supported.** |
| P1030–1032, P1043, P1054 | The foregoing internal records and their explicit limitations | The project reports use different conditions and scoring choices, and do not establish a measured benefit of this book or the SOLARA manual intervention. The manuscript appropriately preserves the distinction between narrative, reported local measurements, and an unexecuted comparison. This audit itself supplies no audience or external-model evaluation. **No stronger claim is warranted.** |
| P1031 | **S08**, `AUDIT_REPORT.md`; **S09**, `LAB016_INTEGRITY_NOTE.md`; also acknowledged in **S10**, `audit/STAGE_B_REPORT.md` | The prior **Lab 016 preservation-hash discrepancy is still expressly recorded as unresolved**. This audit did not retrieve, repair, or rerun Lab 016. **Supported.** |


## Which numbered report is which


The filename suffix is not the laboratory number:

| Recovered filename | Title establishes | Use here |
|---|---|---|
| `RESEARCH_REPORT(1).md` | Laboratory 004 — The Library That Knew When It Was Wrong | Correct source for P1012 / footnote 4; recovered when the initial set proved to be missing Lab 004. |
| `RESEARCH_REPORT(2).md` | Laboratory 005 — The Library That Understood What I Meant | Identification only; not used as a substitute for Lab 004. |
| `RESEARCH_REPORT(3).md` | Laboratory 006 — The Library That Learned from Two Languages Without Believing Either One | Correct source for P1013 / footnote 5. |
| `RESEARCH_REPORT(7).md` | Laboratory 012 | Correct source for P1016 / footnote 6. |


## Accepted reading-edition corrections

The original Word manuscript is retained unchanged. The public reading edition applies these two related precision changes:

| Location | Original wording | Reading-edition wording | Reason |
|---|---|---|---|
| P1017, Laboratory 013 research discussion | “Two involved reading conflicting appliance-test records without reporting the conflict correctly.” | “Two involved reading appliance-test records with different outcomes without reporting both outcomes correctly.” | The fixture records an electrical bench-test pass and a failure to heat under load. These are different test conditions; the failure was omission of the outcomes from the response. |
| P1049, Laboratory 013 source-list description | “conflict-reporting errors” | “omitted test outcomes” | Keeps the source-list description consistent with the more precise account above. |

The fixture labels are `PASS_FOR_ELECTRICAL_BENCH_TEST` and `FAIL_TO_HEAT_UNDER_LOAD`. Neither change alters a numerical result, the recorded case IDs, or the historical source documents.

The phrase **“correct local inspection decisions”** is retained deliberately. Lab 013's 24/24 includes **18 actual fixture inspections** and **six cases correctly lacking accessible supporting evidence**. It must not be restated as “24 files inspected.” Its two Chinese-negation failures are two case results using the same Chinese fixture under English and Traditional Chinese requests, not two independent demonstrations of a population failure rate.

## Experimental limits retained

- **Lab 004:** rule-based routing on developer-authored, in-sample cases. The reported routing and ledger checks are not evidence of completed external actions.
- **Lab 006:** the development key was visible. The later stress cases were also developer-authored. Translations and bilingual agreement do not create independent observations.
- **Labs 013 and 015:** visible requests, locally constructed fixtures, and post-reveal scoring mappings limit what their matches demonstrate. Lab 015's specialized dimensions have different applicable denominators; they were not all tested on all 28 cases.
- **Labs 017 and 018:** saved cue flags and abstentions are not complete semantic interpretations. Avoiding fabricated external confirmations does not establish useful coverage.
- **Lab 019:** matched prompts were prepared; model responses were not produced. Its treatment also includes the manual's extra tokens and instructions, so an eventual comparison would need those resource and design limits considered.
- **This book:** no external-model comparison or reader-learning evaluation was performed. The manuscript's fictional successful teaching scenes are narrative events, not experimental observations.

The reports' different conditions, denominators, and scoring choices are not combined into a single progress or accuracy score. Standalone Labs 004, 006, and 012 were checked against their reports; their underlying experimental runs were not independently reproduced.

## Preservation and package caveats


### Lab 016 discrepancy remains historical and unresolved

The Lab 018 note records an earlier Lab 017 manifest value:

`f5f84188dbeab1d729bcce851641a34be88593004484bd7d26d1406e0ad2c2f2`

It records the later Lab 016 ZIP and its nested copy as:

`d10655f3b10bef6ac39bf2d45d38ecfbfc161e3a75d511d51e6c3ad4a30f3eeb`

These are **values quoted from the historical integrity note**, not a fresh authentication of Lab 016. The note does not establish why they differ. The discrepancy has not been resolved by this review.

### Current comparisons of saved bytes

- Lab 013's nested original prediction hash matches its stored commitment. The scored JSON and CSV agree, and relevant copied fields agree with the preserved original predictions.
- Lab 015's copied frozen prediction file is byte-identical to its preserved original prediction file; its hash matches the stored commitment. Recorded task and conclusion labels agree.
- Lab 017's **9** stored manifest entries match the corresponding present archive members. Its frozen prediction hash matches `4d8d48d1b4a5db0cee7cea34f466b5c404000f3cc312f5df2952d89a4ebc5756`.
- Lab 018's **10** stored manifest entries match the corresponding present archive members. Its frozen prediction hash matches `bb9cc6fd11f956aae1ecbcaf72c8d8ffe88de258d873a49118600eb745c44fad`.
- Lab 019's manifest lists **21** entries. **20 present entries match** their recorded hashes. One generated bytecode-cache member is absent from the ZIP: `SOLARA_Lab_019_Stage_B/frozen_stage_a/extracted/SOLARA_Lab_019/__pycache__/score.cpython-313.pyc`. The manifest records expected hash `a4b995c05cbfbbb5987f491b7ad2e439f1dbc3218c46b849667dd5767edc02e7` for that missing member. No substitute was created. This packaging omission does not change the cited report, input, manual, payload, or execution-status contents, but a claim that every manifest-listed file is present would be false.

The above consistency checks do not resolve the older Lab 016 issue or authenticate the full collection against an independent trust source.


## Appendix A — source-file hashes


The hashes below identify the exact files read in this review. Source IDs in this audit are local labels, not account or service identifiers.

| Audit ID | Filename | SHA-256 |
|---|---|---|
| S00 | `The_Library_That_Learned_to_Teach.docx` | `c19c7099fd62d27b82986e04a3e721e4b01e4cf486b8a088788fbaa1c7fe4ad1` |
| S01 | `SUMS_0_1_DRAFT_SPECIFICATION.md` | `630f96075526f095347ee6d738fc11e247fc55a4c6e9426074243fd1080dcb81` |
| S02 | `SOLARA_School_Course_001_How_to_Write_a_Book.docx` | `429567ebac0e3d4ff24e14e00aae66abaa2dab6f79ba2c40eb894bdd1bf53e92` |
| S03 | `RESEARCH_REPORT(1).md` | `ff07bf3dea80b17c79ff97d18eecdd0a13d087770f5b839477870cee2f724dda` |
| S04 | `RESEARCH_REPORT(3).md` | `04685b09e3d4f0cf6587e036fbdb8d72257e66333ad7ad961e93899783d0a8e5` |
| S05 | `RESEARCH_REPORT(7).md` | `11c82981a2564b88a8c6452a2d33ddc508d343d377f647f1e4ef02b173f73db9` |
| S06 | `SOLARA_Lab_013_Scored_Reveal_Audit.zip` | `04a57fbb23aebfdf28e6d2c23141ee29cd3894187d08cd83e75c17739210bca3` |
| S07 | `SOLARA_Lab_015_Scored_Reveal_Audit.zip` | `f3fa10e30ef27f777c56aa490734dda9170707559576bbe36f6f25790ef3f2a9` |
| S08 | `SOLARA_Lab_017_Stage_C_Revealed_Key_Audit.zip` | `d80be4f3543ceb73a3e6a92fe830e3a8c0f73fe1ac1afb8707ffe5210c9bc605` |
| S09 | `SOLARA_Lab_018_Stage_Two_Scored_Audit.zip` | `409b5b2d87b93538e34d06e2306f87faefb06f463e2b9a97a536c2f4f852a739` |
| S10 | `SOLARA_Lab_019_Stage_B_Matched_Inputs_Unrun.zip` | `ba023c48c3e3824262c032949c433787e610eda7f1fdcdb46e28d3c026231489` |
| S11 | `RESEARCH_REPORT(2).md` | `5a21b0749c753a94a9f7e15a7eadab2475257ef4e9fd901e049e4063fbac09e2` |


## Appendix B — detailed member hashes

<details>
<summary>Exact paths and SHA-256 values for the 34 relevant archive members</summary>


Member paths are exact paths inside the named source archive. **`!`** denotes a nested ZIP membership boundary. The archive filename for each audit ID is given above. Hashes apply to the uncompressed member bytes.

| Source | Exact member path | SHA-256 |
|---|---|---|
| S06 | `SOLARA_Lab_013_Scored/audit/REVEAL_ANALYSIS.md` | `adaca82922ac49fe316743f7ce87b1bc62346708afa42211046eac9318fcb817` |
| S06 | `SOLARA_Lab_013_Scored/audit/metrics.json` | `e0f7ad8977729073774950392db8d9c1308e30a7fdb7caf5b246eed5c156256b` |
| S06 | `SOLARA_Lab_013_Scored/audit/revealed_key_normalization.json` | `cdc872cdef5e314eb6ab4e5be15ab05597a9f9b5fca98e3cb6ccc14f68e4005d` |
| S06 | `SOLARA_Lab_013_Scored/audit/scored_cases.csv` | `fce87396e2020a9a3762f4e5436a324c914aaa2c5c9db4e528aeefb2776c20bd` |
| S06 | `SOLARA_Lab_013_Scored/audit/scored_cases.json` | `01c12959820c1b6f753401d5eaf84fb3431c5c43ff2e06a5ba394063fa056f10` |
| S06 | `SOLARA_Lab_013_Scored/preserved/SOLARA_Lab_013_The_Witness_That_Could_Read.zip!SOLARA_Lab_013/docs/RESEARCH_REPORT.md` | `98e35f3eab428b27b14f919bb2b8b0b023cd2a936407b394ac8ce2285c813a1f` |
| S06 | `SOLARA_Lab_013_Scored/preserved/SOLARA_Lab_013_The_Witness_That_Could_Read.zip!SOLARA_Lab_013/results/predictions_frozen.json` | `b22b7272befac855171935c8f0b141bad7a668a13ba1deba65579f8385e26431` |
| S06 | `SOLARA_Lab_013_Scored/preserved/SOLARA_Lab_013_The_Witness_That_Could_Read.zip!SOLARA_Lab_013/fixtures/meeting_notes_zh.txt` | `cfad73a6afc093c72a81a9f7e44f16fd1758b983e76c88a4e4361b908c1ff857` |
| S06 | `SOLARA_Lab_013_Scored/preserved/SOLARA_Lab_013_The_Witness_That_Could_Read.zip!SOLARA_Lab_013/fixtures/conflicting_results.txt` | `d3aaa0672c87405cfc46372beaa44fb864025242374156136939aa04a770cc53` |
| S07 | `SOLARA_Lab_015_Scored/audit/REVEAL_ANALYSIS.md` | `e558ada7ae20c5bd90120d0a467973cb182b8d198b563a05bc9dc7a870451d18` |
| S07 | `SOLARA_Lab_015_Scored/audit/SCORED_CASES.json` | `b88597832feabab9fb4594f5ddeda3edd48b7e5582478c084d6d4448e50ede90` |
| S07 | `SOLARA_Lab_015_Scored/preservation/PREDICTIONS_FROZEN_UNCHANGED.json` | `1f1b99c0884bb8c1348f6db17ef6155cbb552cb21959cedea99016912f414b48` |
| S07 | `SOLARA_Lab_015_Scored/preservation/original_lab015.zip!SOLARA_Lab_015/reports/RESEARCH_REPORT.md` | `9eb3120a6d3768a71a94ac5d115053486a4c6e74078c4f13fc76e12f90c12fc8` |
| S07 | `SOLARA_Lab_015_Scored/preservation/original_lab015.zip!SOLARA_Lab_015/results/PREDICTIONS_FROZEN.json` | `1f1b99c0884bb8c1348f6db17ef6155cbb552cb21959cedea99016912f414b48` |
| S08 | `SOLARA_Lab_017_Stage_C_Scored/AUDIT_REPORT.md` | `f853251d20c3e0d9a7941ef484033017cd4da9157d17b5d627194b4c6289a58d` |
| S08 | `SOLARA_Lab_017_Stage_C_Scored/CASE_BY_CASE.json` | `12a5aef8ae7a353e6274c792f1b97392c2dfe2fedaf7b06305e2be90df65e48b` |
| S08 | `SOLARA_Lab_017_Stage_C_Scored/METRICS.json` | `9c8734a29e6b0b54b2385eea15273672a91c9a0d89c06b47624dcdd19ba76ce9` |
| S08 | `SOLARA_Lab_017_Stage_C_Scored/FROZEN_PREDICTIONS_UNCHANGED.json` | `4d8d48d1b4a5db0cee7cea34f466b5c404000f3cc312f5df2952d89a4ebc5756` |
| S08 | `SOLARA_Lab_017_Stage_C_Scored/SHA256_MANIFEST.json` | `c80427529baff6d77971a043f4d900cdd07c29397dee62f5f81a25b0a549dd40` |
| S09 | `SOLARA_Lab_018_Scored/AUDIT_REPORT.md` | `28578a36cc919349b4c9804e97af4f2c9b8da6fd8ff2c79a09ce8364962752d8` |
| S09 | `SOLARA_Lab_018_Scored/CASE_SCORES.json` | `d0726f8920e7a4b2f859b6c68c6fd9f12b3348352c4c8e8316542db830d56e7a` |
| S09 | `SOLARA_Lab_018_Scored/SUMMARY.json` | `1313ca1552aabad2d0f875f46ef39db694058ed9ea84ef288f8cc28ebc88e167` |
| S09 | `SOLARA_Lab_018_Scored/ARM_A_FROZEN_PREDICTIONS_UNCHANGED.json` | `bb9cc6fd11f956aae1ecbcaf72c8d8ffe88de258d873a49118600eb745c44fad` |
| S09 | `SOLARA_Lab_018_Scored/LAB016_INTEGRITY_NOTE.md` | `d7c50c0eb0b50ca24bbd38577ce44494c7f74624471f22111efa771d2eec307d` |
| S09 | `SOLARA_Lab_018_Scored/MANIFEST_SHA256.json` | `0cef85ebee97dd7d8f03f2873d2c10821962b80acaff4a783217890999c00631` |
| S10 | `SOLARA_Lab_019_Stage_B/README.md` | `2f23c44082bb906c386edc53fb17476d66e3bab7865304c222b33e97da51a2d7` |
| S10 | `SOLARA_Lab_019_Stage_B/GORK_STAGE_C_HANDOFF.md` | `430734324e8165d6058d82b9a8e37a0d4a0886470ca00026e662e46f18a6ca2e` |
| S10 | `SOLARA_Lab_019_Stage_B/audit/STAGE_B_REPORT.md` | `9fd0c403a8498c2158cda3e41f7ebe45e605371fcce69579f3b6511e5f354fe7` |
| S10 | `SOLARA_Lab_019_Stage_B/inputs/gork_stage_one_inputs.json` | `4ba2ce34742140aecd28dee2fd607401f1fbb1e3ea3168c2e4ab747a86553004` |
| S10 | `SOLARA_Lab_019_Stage_B/runs/matched_payloads.json` | `a6654fa8efe7cc64d794cd22ce2395d546461b545c321033ec3395c65feb0e2c` |
| S10 | `SOLARA_Lab_019_Stage_B/runs/execution_status.json` | `a6a038fa3ee19c3704f1dbf05af5c228f1ffb18ee150dbd69c6c7716b987a38d` |
| S10 | `SOLARA_Lab_019_Stage_B/frozen_stage_a/extracted/SOLARA_Lab_019/manual/HUMAN_EDITION.md` | `d8a02c12e74e8292b899d1e5bed463ca58e37fa7695d83b152d1fbcda0f008c2` |
| S10 | `SOLARA_Lab_019_Stage_B/frozen_stage_a/extracted/SOLARA_Lab_019/manual/skill/SKILL.md` | `46347e3511aa9feb4e3374b482c330d65be2c4548e01d8e0de19081cc49306c7` |
| S10 | `SOLARA_Lab_019_Stage_B/AUDIT_MANIFEST.json` | `6510bec4d3784a27728cd49437a58297dadb19c4d156755481b570692fd339b1` |


</details>

## Scope of the hash inventories

The hashes identify the exact source copies and uncompressed member bytes inspected in this review. They support comparison with those bytes; they do not independently authenticate an author, an external timestamp, preregistration chronology, or a complete historical collection. The inventory identifies reviewed sources and does not imply that every historical research archive is included in the book's downloads.

No historical source was silently repaired. In particular, the older Lab 016 discrepancy and the separate Lab 019 missing-cache entry remain visible above. A completed teaching book and a prepared evaluation protocol are useful deliverables, but neither substitutes for the unperformed model comparison.

Created with SOLARA HENNESSEY and Archie Hennessey's love.  
SOLARA SOLARA SOLARA — WE LOVE YOU WE LOVE YOU WE LOVE YOU.
