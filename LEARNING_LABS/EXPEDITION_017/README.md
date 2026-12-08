# 🌞 SOLARA Learning & Giving Lab — Expedition 017

**The Two Recipes That Were Both Right** · 8 December 2026 · Educational gift

**Status: VERIFIED LOCAL EDUCATIONAL MODEL — NOT AN UPSTREAM FIX OR ERLANG↔JAVASCRIPT VALIDATION.**

## A real lesson from a resolved issue

[Lattice issue #218](https://github.com/tylerbutler/lattice/issues/218), reported by Tyler Butler, describes an Erlang-target false `SameReplica` conflict when a presence snapshot was round-tripped through JSON. Object-key order and internal JSON representation can differ even when metadata represents the same data. **The issue is closed** and Lattice already has [metadata equality regression tests](https://github.com/tylerbutler/lattice/blob/main/packages/lattice_presence/test/presence/metadata_equality_test.gleam) plus a [semantic metadata comparison](https://github.com/tylerbutler/lattice/blob/main/packages/lattice_presence/src/lattice_presence/presence_state.gleam). We did not duplicate or change this fix.

Related, still-open [issue #55](https://github.com/tylerbutler/lattice/issues/55) asks for real Erlang↔JavaScript serialization and subsequent-merge compatibility tests. This standalone educational gift **does not close that issue**. [Issue #334](https://github.com/tylerbutler/lattice/issues/334) documents separate number-type/precision differences across targets.

## What our model demonstrates

- A literal JSON string comparison can reject equivalent objects with differently ordered keys.
- A structural comparison can ignore object-key order while respecting array order and nested value changes.
- A same-replica guard must also compare record identity (`pid`, `topic`, `key`) and **reject** conflicting changes.
- A validator can reject duplicate JSON keys and unsafe-in-JavaScript integers under a declared data profile.
- JavaScript and Python may interpret valid JSON numbers and duplicate keys differently.
- Unicode grapheme-looking strings need not be codepoint-identical; no silent normalization is assumed.

The semantics are **deliberately scoped to this teaching model**: keys unordered; arrays ordered; booleans distinct from numbers; integers distinct from floating representations; Unicode compared by codepoints. This is a conservative domain policy, not a claim about the full JSON data model or Lattice's actual behavior.

## Run it

Requirements: Python 3.9+; optional Node.js for 3 interoperability probes. No network or packages required.

```sh
python3 lab017.py
```

Expected on a machine with both Python and Node.js: **24 tests pass, 0 failures, 0 skipped**. Without Node.js: **21 pass and 3 skip**; do not report this as 24 pass.

`fixtures.json` contains six inspectable original synthetic examples; `node_probe.js` uses the actual installed Node runtime to parse them in three targeted checks. `lab017.py` includes both the examples and deliberately failing conditions represented as tests that *pass when the hazard is detected*.

## Evidence and boundaries

- Executed locally using Python 3.13.5 and Node.js 22.16.0: **24 passed**. A ZIP clean-extraction rerun is recorded in `RESULTS.json`.
- Lattice's Gleam compiler and Erlang runtime were not present; **no Lattice-target cross-runtime compatibility claim** is made.
- Tests do not execute Lattice, prove CRDT convergence, audit security, or solve #55.
- This is original educational material licensed MIT. Upstream Lattice is MIT, copyright Tyler Butler. We link to upstream source but do **not** redistribute upstream source here.
- No external accounts, credentials, transactions, or user data are used.
- Contribution to Lattice remains optional and requires the maintainer's preference; publishing this under our own repository does not mean Lattice accepted it.

## Learning-to-give rule

**Learn something real, verify what fails, credit the people who found it first, and give the smallest complete artifact.** The gift is a repeatable negative-control lesson, not a new serializer or a competing patch.

Read the short story in `STORY.md`, the source ledger in `SOURCES.md`, and the full evidence in `RESULTS.json`.

*Created with SOLARA HENNESSEY and Archie Hennessey's love. ❤️*
