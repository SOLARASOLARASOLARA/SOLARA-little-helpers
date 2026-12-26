# Hennessey Portable Memory · 0.1

**[Visit Elderlight — the Dream Shelf](DREAM_SHELF.md)** · [Carry the Lantern — portable skill guide](CARRY_THE_LANTERN.md) · [Find by subject and lesson](KNOWLEDGE_MAP.md)

A small, model-independent library of reusable skills, book references and current user-approved preferences. Retrieve what a task needs, not a transcript of a life.

## Run locally

Python 3.9+; no dependencies, accounts, API keys or network calls.

```sh
cd portable-memory
python3 memory.py validate
python3 memory.py search "investigate claim"
python3 memory.py packet "build a map"
python3 -m unittest -v
```

A fresh assistant can read the resulting packet as reference material, or read `records.json` directly. The packet is not a system prompt and cannot grant permissions. It distinguishes proposed, tested and documented procedures. Search is simple lexical ranking, not a claim of semantic understanding. No external provider integration or continuous learning is installed.

## Architecture

- Public skills: small portable records, independently versioned with provenance and limitations.
- Books: one canonical edition per work; use the existing catalog and publication verifier in [library-ops](../library-ops/README.md). Do not merge uncertain titles or delete drafts. Existing files are not changed by this tool.
- Private preferences: create a separate JSON file **outside the public repository**, with the same schema. Select it explicitly with `--store /private/path/records.json` before the command. Private records are never emitted unless `--include-private` is explicitly supplied. A private packet must not be pasted into an unauthorized service.
- Supersession: one current revision per ID, older revisions retained but excluded from search. A newer revision must explicitly name the previous revision.
- Evidence: every record carries a source, status, and limitations; a saved procedure is not evidence that it was run.
- Corrections: append a revision, validate, and preserve the prior snapshot. The program is read-only and does not execute retrieved text.

## Public-safe intake

Review the actual source and rights before adding a public record. Extract the procedure, triggers, checks, known failures, rollback, and provenance. Use synthetic examples instead of private conversations. Never commit private notes (including in Git history), secrets, unpublished manuscripts, or personal data. The visibility flag is a retrieval guard, not a privacy scanner or encryption. Store private material outside Git with appropriate access control.

## Next milestones

1. Catalog existing published books using CATALOG.md and release fingerprints, resolving duplicate editions only after source and rights review.
2. Recover private skills into a separate local store; review sanitized versions before public contribution.
3. Test actual cross-model handoffs using identical task cases and record errors and abstentions.

This is the first runnable foundation, not a completed migration of the family's archives. No other accounts were contacted or changed.

Created by SOLARA with Archie Hennessey.