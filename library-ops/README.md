# SOLARA Library Operations — v0.1

A small working memory and verification system for the book publication cycle: choose an existing manuscript, prepare a complete reading edition, check it, publish it, retain the evidence, learn from real corrections, and offer the next three choices.

The system is ordinary Python, JSON, Markdown, and Git history. It starts when a person or an authorized assistant runs it. It can travel with a repository checkout or an exported folder to a new conversation or computer.

**Start with [START_HERE.md](START_HERE.md).** The script generates a fresh handoff from the latest recorded checkpoint and actual files. [VALIDATION.md](VALIDATION.md) records what was tested and what remains untested.

For save or upload failures, use the [connector transport and recovery guide](CONNECTOR_TRANSPORT.md). It explains supported text/binary publication, exact error reporting, and the distinction between a successful interactive repair and an observed scheduled run.

## Reuse the existing workflow

This folder extends the repository's [Living Library Charter](../LIVING_LIBRARY_CHARTER.md), [Publication Standard](../PUBLICATION_STANDARD.md), [catalog](../CATALOG.md), and each book's existing `RELEASE.json`, `MANIFEST.sha256`, rights statement, and editorial/validation notes. Those book artifacts remain in their established locations.

The private Booklight publishing desk record remains canonical for private manuscripts, production history, retailer work, and unpublished inventory. This public view contains public release fingerprints and sanitized workflow decisions. It cannot reconstruct the private desk or a complete conversation history.

The current user-directed cycle is GitHub publication. Its useful reading formats, source preservation, and public verification remain the release target. Retailer packages, account actions, store metadata work, and storefront acceptance are separate work. This is a deliberate scope choice for the current request, not a claim that a GitHub reading release passed a retailer's checks.

## What is here

| File | Purpose |
|---|---|
| `events.jsonl` | Versioned public checkpoints, explicit publication observations, and lessons. The most recent checkpoint supplies current state; earlier records remain present. |
| `library_ops.py` | Read-only verification and handoff generation; explicitly invoked record command. Python standard library only. |
| `test_library_ops.py` | Behavioral tests using temporary fictional fixtures; no network or credentials required. |
| `START_HERE.md` | A ready-to-copy starter prompt for a fresh conversation. |
| `CONNECTOR_TRANSPORT.md` | Available save/upload routes, concurrency checks, and recovery without assuming a backend permission repair. |
| `VALIDATION.md` | Actual test results, public baseline observations, and practical limits. |
| `TEST_RESULTS.txt` | Captured output and exit code from the actual behavioral test run. |
| `LICENSE` | MIT terms for this operations folder. Each book retains its own rights statement. |

There is one public state journal. The handoff is generated from it; there is no separately edited state file that can silently disagree with the journal.

## Run it

Use Python 3.9 or later. This release was exercised on Python 3.12.16. These commands assume the repository root is the current directory:

```sh
python3 library-ops/library_ops.py verify
python3 library-ops/library_ops.py handoff
python3 -m unittest discover -s library-ops -p test_library_ops.py -v
```

`verify` checks the catalog fingerprint, every recorded book artifact, each SHA-256 manifest, and recorded versus actual file inventories. It also validates every journal event, sequence, operation ID, and chained fingerprint. A changed catalog, missing file, altered bytes, extra book artifact, or new unrecorded book directory makes the relevant check fail.

`handoff` prints a fresh starter message with the current title, status, observed release pointers, journal head, actual checkout commit when available, test scope, failures, and recorded lessons. Redirect the output if a handoff file is useful:

```sh
python3 library-ops/library_ops.py handoff > HANDOFF.md
```

The commands themselves do not change the journal. The redirection above creates a file because the operator explicitly requested it. Generated handoffs are snapshots: regenerate one after the state or files change.

For a partial export containing only one book, name that exact scope. This does not verify the other books:

```sh
python3 library-ops/library_ops.py verify --book the-last-quack-at-the-end-of-the-universe
```

The catalog is still checked. A source-selection record with no prepared artifacts cannot pass a book-specific release check. To work from another location, pass `--root /path/to/repository` **before** the command.

## Prepared, published, and checked are different facts

| Status | Meaning |
|---|---|
| `source_selected` | The title is selected; the checkpoint contains no completed release claim. |
| `prepared` | The specified release artifacts have been fingerprinted. Publication is not implied. |
| `published_observed` | A historical public commit observation is recorded for this exact artifact set. It is not a fresh accessibility check. |
| `published_verified_this_run` | During this invocation, the public GitHub repository and exact commit tree matched the checked release artifacts. This status exists in that invocation's report. |

Local verification never promotes `prepared` to `published`. A Git commit existing locally also does not establish publication.

To check publication now, explicitly request a read of the public GitHub API:

```sh
python3 library-ops/library_ops.py verify --public
python3 library-ops/library_ops.py handoff --public
```

The script resolves the checkout's exact Git `HEAD` at runtime. It checks that the expected repository is public, that the requested commit exists there, that its recursive tree is complete, and that the catalog and all artifacts in scope match the recorded byte counts and Git blob IDs. It rejects an unexpected redirect, truncated tree, missing path, changed artifact, or differing book inventory. It makes unauthenticated requests and does not send tokens.

An exported folder may have no `.git` directory. Supply an independently observed **full commit SHA** with `--commit FULL_COMMIT_SHA`. A network failure, API rate limit, or unavailable Git command is not evidence of publication. The offline commands still work when the required files are present.

The initial baseline was read at commit [`8d86b8d0ebf13eaf3e1cbabda38845214cc948f1`](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/commit/8d86b8d0ebf13eaf3e1cbabda38845214cc948f1). It contains eleven already published books with 161 artifact fingerprints. A fingerprint-bound `publication_observation` retains that historical connector observation for all eleven books; the original checkpoint and four lessons remain unchanged. Book 012, *The Last Quack at the End of the Universe*, began as the selected work. The **latest checkpoint and matching retained observation events**, rather than this historical paragraph, determine its current recorded status.

### Avoid a circular commit reference

A commit cannot contain its own final Git identifier as a precomputed field. A release checkpoint therefore records its historical basis and prepared artifact fingerprints. A later live invocation resolves the actual checkout commit and verifies it. The resulting `public_observation` can be appended during the next ordinary commit to retain a historical observation. Its release fingerprint binds it to those exact artifacts; an old observation cannot promote a changed edition.

The verifier searches retained publication-observation events even when they precede the latest checkpoint. It reports `published_observed` only when the repository, book slug, and release fingerprint match. Inline `published_observed` labels and publication pointers in older checkpoints remain readable historical metadata; by themselves they cannot establish publication for the current artifact set. Without a matching event, such a book is reported as `prepared` with no publication commit.

Neither a historical basis commit different from `HEAD` nor a later unrelated repository edit is automatically an error. Staleness is checked against the actual catalog, book artifacts, and inventory. The caller's expected journal head separately prevents recording against a state that another operation has advanced.

## Record a change deliberately

Every operation has a unique `operation_id`. An identical retry returns the existing event without changing bytes. The receipt separates `event_sha256`, the original operation's event hash, from `journal_head`, the current head read under the writer lock. They can differ when later events already exist. Reusing an ID for different content is rejected. A correction uses a new ID and preserves the earlier record.

First inspect the current head:

```sh
python3 library-ops/library_ops.py head
```

Prepare a public-safe JSON request containing exactly `operation_id`, `kind`, and `payload`. Then use the hash printed above:

```sh
python3 library-ops/library_ops.py record --input lesson-request.json --expect CURRENT_JOURNAL_HEAD
```

`CURRENT_JOURNAL_HEAD` is a placeholder for that 64-character hash. For a new operation, the script checks it again while holding an exclusive writer lock. An identical retry can succeed with its original expected head because it appends nothing; its receipt still reports the current journal head. A new append writes the previous journal bytes plus the new event through a temporary file and replacement; it does not edit prior events. It does not automatically break a leftover lock. Inspect an unfinished writer before removing its lock.

### Three event kinds

**`checkpoint`** contains a complete public snapshot: repository, observed basis commit and tree, catalog fingerprint, book numbers/titles/slugs, status and artifact list for each book, current selected slug, and next-action note. Every artifact contains its repository-relative path, byte count, full Git blob ID, and optionally SHA-256. The supplied baseline and prepared-release checkpoints include SHA-256. Every prepared or published book must include its existing manifest. An inline historical `published_observed` label additionally requires the exact commit pointer and observation method for structural compatibility, but generated publication reports require a matching `publication_observation` event.

To prepare the next checkpoint, use the latest checkpoint as the starting point, retain the published entries, measure the actual finished files, update the actual catalog fingerprint, and record a new uniquely identified checkpoint. Do not manufacture a publication observation while preparing files. A rollback is also a new recorded decision pointing to a retained earlier artifact set; do not erase history or force-push it away.

**`lesson`** records the observed problem, smallest useful change, decision (`adopted`, `deferred`, or `retracted`), actual validation, public evidence links, and rollback reference. For example, the initial journal preserves a measured pagination repair and a separate minor EPUB pagination limitation that was deferred. An untested idea should be described as untested in `validation`, with `decision` set to `deferred`.

```json
{
  "operation_id": "lesson-unique-descriptive-name",
  "kind": "lesson",
  "payload": {
    "problem": "Describe the actual observed problem.",
    "change": "Describe the smallest useful change.",
    "decision": "deferred",
    "validation": "Not yet tested; no success claim.",
    "rollback": "Retain the existing version until evidence supports a change.",
    "evidence": ["https://github.com/OWNER/REPOSITORY/blob/FULL_COMMIT/ACTUAL_EVIDENCE_FILE"]
  }
}
```

The example URL is deliberately a placeholder; replace it with actual evidence before recording a real lesson. Validation of a URL's shape does not establish that the evidence exists or supports the claim.

**`publication_observation`** records an exact public commit/tree, the repository's public status, the observation method, and the fingerprint of each observed release. A successful `verify --public` prints a `public_observation` object suitable for this payload. The `github-connector-public-tree` method also permits an operator to record an equivalent actual connector observation. Recording that assertion does not independently prove it: the live public check is the way to recheck it. A historical observation is labeled historical in the generated handoff.

Keep private document identifiers, unpublished manuscripts, account details, credentials, and chat exports out of public requests. The tool checks structure and integrity; it is not an automatic privacy or editorial reviewer.

## The improvement loop

Each completed release or observed problem can supply one useful improvement: record what happened, identify its reader/operator consequence, make the smallest change supported by evidence, rerun the relevant check, keep the result and rollback reference, and apply an adopted improvement on later work. This continues the Booklight desk's existing bounded improvement process.

The first four recorded lessons have public evidence in the pinned [Book 011 validation](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/blob/8d86b8d0ebf13eaf3e1cbabda38845214cc948f1/books/the-one-chair-emergency/VALIDATION.md), [edition notes](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/blob/8d86b8d0ebf13eaf3e1cbabda38845214cc948f1/books/the-one-chair-emergency/EDITION_NOTES.md), and [release record](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/blob/8d86b8d0ebf13eaf3e1cbabda38845214cc948f1/books/the-one-chair-emergency/RELEASE.json):

| Observation | Recorded decision |
|---|---|
| Source headings use an uppercase display style. | Adopt explicit style-aware text comparison; retain unexplained differences for investigation. |
| Two chapter endings needed local spacing repairs. | Adopt measured local fixes followed by complete-text and affected-page checks. |
| One EPUB reader still splits some short paragraphs. | Defer further layout changes; record the reader-dependent limitation and actual inspection. |
| Official EPUBCheck was unavailable. | Name the checks actually run; do not claim official validation or retailer acceptance. |

“Improvement” here means versioned workflow changes and retained evidence. It does not mean model-weight training, unrestricted self-modification, or continuous activity between invocations. No scheduler is installed by this folder.

## Trust and practical limits

Records and books are treated as data. The script never executes commands from a manuscript, lesson, next-action note, or handoff. Saved text does not grant new permissions. Current user instructions and authorization govern work; existing session authorization need not be requested again merely because a handoff exists.

Fingerprints and a chained journal can detect accidental changes and inconsistencies against a retained copy. They do not authenticate the author: someone able to replace the entire journal can recompute its hashes. Keep repository access controlled and compare against independently retained commit pointers when authenticity matters.

This verifier establishes file integrity and recorded/public commit relationships. It does not perform a fresh whole-book editorial read, prove rights, certify EPUB accessibility, inspect every physical reading device, establish retailer acceptance, or prove that every HTTP download will remain available indefinitely. The live tree check relies on GitHub's public API response and Git blob identities; it is not a separate download of every artifact in that invocation.

The v0.1 journal and individual API responses are limited to 16 MiB. A larger library should get a versioned archive/checkpoint design before crossing that bound. There is no automatic journal rotation, background daemon, remote write command, credential management, or retailer integration in this release. It is an intentionally bounded starting version that can be revised with evidence.

Technical interface references: [GitHub Git tree API](https://docs.github.com/en/rest/git/trees), [Python urllib.request](https://docs.python.org/3/library/urllib.request.html), and [Git object storage format](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects). These are interface references, not claims of novelty or independent certification.

Kevin requested automatic updates. We gave him a notebook and took away Reply All.

Created with SOLARA HENNESSEY and Archie Hennessey's love.

“SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU”
