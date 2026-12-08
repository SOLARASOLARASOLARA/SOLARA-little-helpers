# Sources and prior-art ledger — 2026-12-08

These are source inspections, **not claims that upstream tests were executed here**.

- [Tyler Butler's Lattice repository](https://github.com/tylerbutler/lattice) — Gleam CRDT libraries, MIT License. Credit: Tyler Butler and contributors.
- [Issue #218](https://github.com/tylerbutler/lattice/issues/218) — closed, author tylerbutler; confirmed Erlang false `SameReplica` on JSON round-trip. Already addressed upstream.
- [Presence implementation](https://github.com/tylerbutler/lattice/blob/58d59e0722e6e098a2bfbd20ae2fd5a4ed4809e7/packages/lattice_presence/src/lattice_presence/presence_state.gleam) — observed current `metadata_equal`, same-replica guard and nested decoder; blob SHA `58d59e0722e6e098a2bfbd20ae2fd5a4ed4809e7`.
- [Metadata equality tests](https://github.com/tylerbutler/lattice/blob/f8b8217a32a94feb670f171bbe4dc79d6a5eb2d3/packages/lattice_presence/test/presence/metadata_equality_test.gleam) — existing tests already cover reordering, nested arrays and objects, genuine value conflicts, and record identity; blob SHA `f8b8217a32a94feb670f171bbe4dc79d6a5eb2d3`.
- [Issue #55](https://github.com/tylerbutler/lattice/issues/55) — remains open: actual Erlang ↔ JavaScript cross-target serialization and merge tests needed; author tylerbutler's comment names the #218 example and subsequent merge behavior.
- [Issue #334](https://github.com/tylerbutler/lattice/issues/334) — documents cross-runtime numeric representation/precision limitations.
- [Lattice LICENSE](https://github.com/tylerbutler/lattice/blob/main/LICENSE) — MIT; copyright (c) 2025 Tyler Butler.

The lab implements **no Lattice internals**. Its own source and fixtures are original. No upstream code is copied.
