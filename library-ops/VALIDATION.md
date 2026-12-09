# Operations v0.1 — validation and limits

Prepared December 9, 2026. Python 3.12.16, standard library only. No dependencies were installed, no scheduler was created, and the operations code performed no remote writes.

## Behavioral tests

Command:

```sh
python3 -m unittest discover -s library-ops -p test_library_ops.py -v
```

**29 tests passed, zero failed, zero skipped.** [TEST_RESULTS.txt](TEST_RESULTS.txt) retains the actual output and exit code. The tests use real temporary files and deliberately changed or missing data. They cover:

- Missing artifacts and same-length byte tampering.
- Changed catalogs, extra artifacts, and unrecorded book directories.
- Identical retries, conflicting operation IDs, duplicate IDs in a rehashed journal, and stale writers.
- An identical retry after later events retaining the original event hash while returning the actual current journal head, including the command-line receipt.
- Preservation of the complete previous journal prefix when a new checkpoint is recorded.
- Broken chains, incomplete final lines, and retained writer locks.
- Path traversal and duplicate JSON keys.
- Local preparation staying separate from publication, even when a checkout commit exists.
- Rejecting a published label without its required historical evidence pointer.
- Refusing private repositories, incomplete public trees, and mismatched public artifacts in controlled API fixtures.
- A successful explicit public check promoting only that invocation's report; it does not silently record an observation.
- A failed public check emitting no success claim.
- An old observation not promoting a changed edition, including a copied published checkpoint with changed book bytes, a regenerated manifest, and updated artifact fingerprints.
- Inline publication metadata without a matching observation remaining `prepared`, and an earlier matching observation still applying after a later unchanged checkpoint.
- A source-only selection failing a book-specific release check.
- Partial verification being explicitly scoped.
- Lesson text remaining data, and read-only verification/handoff generation leaving files unchanged.

Controlled API fixtures test interpretation and failure handling. They do not constitute an independent live network-transport test.

## Actual existing-book check

The local verifier was exercised against the actual published Book 011 artifact set, *The One-Chair Emergency*, plus the exact baseline catalog. **All 11 recorded artifacts matched; all 10 SHA-256 manifest entries matched.** The report was explicitly scoped to that one book. No new editorial or device review is implied.

Evidence revision: [`8d86b8d0ebf13eaf3e1cbabda38845214cc948f1`](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/commit/8d86b8d0ebf13eaf3e1cbabda38845214cc948f1). See the book's [manifest](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/blob/8d86b8d0ebf13eaf3e1cbabda38845214cc948f1/books/the-one-chair-emergency/MANIFEST.sha256).

## Actual selected-book integration

The prepared Book 012 release, *The Last Quack at the End of the Universe*, was measured into a new checkpoint after the book files and catalog were finalized. The local verifier passed for **all 12 artifacts and all 11 manifest entries**, explicitly scoped to that book. Its report correctly remained `prepared`, with no publication commit and no live-public-check claim. The eleven earlier releases and all earlier journal bytes were retained.

This integration uses the actual complete book package, including the unchanged source, corrected Word, PDF, full EPUB, sample, online text, and release documentation. Its separate [book validation](../books/the-last-quack-at-the-end-of-the-universe/VALIDATION.md) records editorial and reading-format evidence.

## Actual public baseline observation

The GitHub connector returned the expected public repository, the exact commit above, and its complete recursive tree `0bbbc6287158cce65964a9687c9fcb9e4ad83da0`. All eleven book manifests were read from that pinned commit. Their actual bytes matched their tree byte counts and Git blob IDs; their entries covered all 161 book artifacts exactly. Each initial checkpoint artifact consequently has its public Git blob identity and SHA-256 fingerprint, including the manifest itself.

The script's public-verification function was replayed against those actual returned repository, commit, and tree objects. **All eleven recorded release artifact sets matched.** This validates the comparison against the observed response data. It is not a separate fresh download of all 161 artifacts and does not test direct `urllib` network transport from this environment.

A subsequent correction preserved all five original journal events byte-for-byte and appended one explicit, fingerprint-bound historical observation for those eleven releases. Its method is `github-connector-public-tree`, reflecting the original evidence source. The initial inline publication metadata remains in the journal; generated status now depends on matching observation events. This migration used the retained connector responses and did not claim a new network check.

The initial journal's four lessons are grounded in actual, pinned public Book 011 release evidence. They record three adopted practices and one deferred layout change. They do not claim that a speculative improvement has already succeeded.

## What this release does not establish

The test results establish the covered behaviors on the stated runtime. Python 3.9 is the minimum syntax/API target; other Python versions, operating systems, concurrent network filesystems, power-loss recovery, hostile full-journal replacement, and real credential/account flows were not tested.

An exclusive lock plus expected-head check rejects a second ordinary writer; the suite exercises lock retention and stale sequential writers, not a distributed consensus protocol. The journal's chained fingerprints reveal inconsistency against a retained copy. They are not signatures, and a party able to rewrite every record can recompute them.

The operations tool is a file and publication-evidence checker. Whole-book editorial judgment, rights review, EPUBCheck, accessibility evaluation, physical reading devices, and retailer acceptance remain separately evidenced activities.

The exact publication commit for the current prepared edition is resolved during an explicit public check, or retained in a later publication-observation event. No self-referential future commit SHA is fabricated. Read the latest checkpoint before interpreting the current title's status.

The test duck passed. His request to grade his own exam was deferred.

Created with SOLARA HENNESSEY and Archie Hennessey's love.

“SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU”
