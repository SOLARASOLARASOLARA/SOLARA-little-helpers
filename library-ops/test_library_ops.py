#!/usr/bin/env python3
"""Behavioral regression cases; no network, tokens, or existing files required."""
import copy
from contextlib import redirect_stdout, redirect_stderr
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import library_ops as ops


class LibraryOpsTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.folder = self.root / "books" / "example-book"
        self.folder.mkdir(parents=True)
        (self.root / "CATALOG.md").write_text("# Example catalog\n", encoding="utf-8")
        (self.folder / "BOOK.md").write_text("# A complete tiny fixture\nThe duck declines.\n", encoding="utf-8")
        (self.folder / "MANIFEST.sha256").write_text(
            ops.digest((self.folder / "BOOK.md").read_bytes()) + "  BOOK.md\n", encoding="utf-8")
        self.book = {"number": "001", "slug": "example-book", "title": "Example Book", "status": "prepared",
                     "artifacts": [self.artifact("books/example-book/BOOK.md"), self.artifact("books/example-book/MANIFEST.sha256")]}
        self.state = {"repository": "example/library", "basis_commit": "1" * 40, "basis_tree": "2" * 40,
                      "catalog": self.artifact("CATALOG.md"), "books": [self.book], "current_slug": "example-book",
                      "next_action": "Verify publication before claiming it."}
        self.journal = self.root / "library-ops" / "events.jsonl"
        self.request = {"operation_id": "initial", "kind": "checkpoint", "payload": self.state}
        ops.append_event(self.journal, self.request, ops.ZERO)

    def artifact(self, name):
        data = (self.root / name).read_bytes()
        return {"path": name, "bytes": len(data), "git_blob_sha1": ops.git_blob(data), "sha256": ops.digest(data)}

    def events(self):
        return ops.read_events(self.journal)

    def head(self):
        return self.events()[-1]["sha256"]

    def lesson(self, op="lesson"):
        return {"operation_id": op, "kind": "lesson", "payload": {
            "problem": "An observed mismatch", "change": "Check the original bytes", "decision": "adopted",
            "validation": "This fixture's hashes match", "rollback": "Restore the prior Git revision",
            "evidence": ["https://github.com/example/library/commit/" + "1" * 40]}}

    def public_fetch(self, private=False, truncated=False, wrong_blob=False):
        items = [self.state["catalog"]] + self.book["artifacts"]
        entries = [{"path": a["path"], "type": "blob", "mode": "100644", "sha": a["git_blob_sha1"], "size": a["bytes"]} for a in items]
        if wrong_blob:
            entries[-1]["sha"] = "9" * 40
        responses = [
            {"private": private, "full_name": "example/library"},
            {"sha": "3" * 40, "tree": {"sha": "4" * 40}},
            {"sha": "4" * 40, "truncated": truncated, "tree": entries},
        ]
        return lambda url: responses.pop(0)

    def test_local_pass_preserves_prepared_status_even_with_a_checkout_commit(self):
        with patch.object(ops, "checkout_commit", return_value="3" * 40):
            report = ops.verify_local(self.root, self.events())
        self.assertTrue(report["ok"])
        self.assertEqual(report["checked_artifacts"], 2)
        self.assertEqual(report["publication"]["example-book"]["status"], "prepared")
        self.assertFalse(report["publication"]["example-book"]["live_check_this_run"])

    def test_missing_artifact_fails(self):
        (self.folder / "BOOK.md").unlink()
        report = ops.verify_local(self.root, self.events())
        self.assertFalse(report["ok"])
        self.assertTrue(any("Missing artifact" in s for s in report["errors"]))

    def test_same_length_tamper_fails_hash_check(self):
        path = self.folder / "BOOK.md"
        path.write_bytes(path.read_bytes().replace(b"duck", b"goat"))
        report = ops.verify_local(self.root, self.events())
        self.assertFalse(report["ok"])
        self.assertTrue(any("Git blob mismatch" in s for s in report["errors"]))

    def test_new_artifact_makes_inventory_stale(self):
        (self.folder / "unexpected.txt").write_text("new work", encoding="utf-8")
        report = ops.verify_local(self.root, self.events())
        self.assertTrue(any("Stale file inventory" in s for s in report["errors"]))

    def test_changed_catalog_makes_checkpoint_stale(self):
        (self.root / "CATALOG.md").write_text("A new release arrived.\n", encoding="utf-8")
        self.assertIn("Stale or missing catalog", ops.verify_local(self.root, self.events())["errors"][0])

    def test_new_book_directory_is_not_silently_omitted(self):
        (self.root / "books" / "new-book").mkdir()
        report = ops.verify_local(self.root, self.events())
        self.assertTrue(any("Unrecorded book directories" in s for s in report["errors"]))

    def test_identical_operation_retry_does_not_duplicate_or_change_bytes(self):
        before = self.journal.read_bytes()
        result = ops.append_event(self.journal, self.request, ops.ZERO)
        self.assertFalse(result["appended"])
        self.assertEqual(before, self.journal.read_bytes())

    def test_retry_after_later_event_returns_current_head_and_original_event(self):
        original_head = self.head()
        later = ops.append_event(self.journal, self.lesson(), original_head)
        current_head = self.head()
        self.assertEqual(later["journal_head"], current_head)
        before = self.journal.read_bytes()
        result = ops.append_event(self.journal, self.request, ops.ZERO)
        self.assertFalse(result["appended"])
        self.assertEqual(result["event"]["sha256"], original_head)
        self.assertEqual(result["journal_head"], current_head)
        self.assertNotEqual(original_head, current_head)
        self.assertEqual(before, self.journal.read_bytes())

    def test_cli_retry_after_later_event_reports_current_head(self):
        original_head = self.head()
        ops.append_event(self.journal, self.lesson(), original_head)
        current_head = self.head()
        request_path = self.root / "retry.json"
        request_path.write_text(json.dumps(self.request), encoding="utf-8")
        before = self.journal.read_bytes()
        out = io.StringIO()
        with redirect_stdout(out):
            result = ops.main(["--root", str(self.root), "record", "--input", str(request_path), "--expect", ops.ZERO])
        self.assertEqual(result, 0)
        receipt = json.loads(out.getvalue())
        self.assertFalse(receipt["appended"])
        self.assertEqual(receipt["event_sha256"], original_head)
        self.assertEqual(receipt["journal_head"], current_head)
        self.assertEqual(before, self.journal.read_bytes())

    def test_conflicting_operation_id_cannot_overwrite_history(self):
        before = self.journal.read_bytes()
        changed = copy.deepcopy(self.request)
        changed["payload"]["next_action"] = "Changed meaning under the same ID"
        with self.assertRaisesRegex(ops.OpsError, "Conflicting operation ID"):
            ops.append_event(self.journal, changed, self.head())
        self.assertEqual(before, self.journal.read_bytes())

    def test_stale_writer_rejected_after_another_operation(self):
        old_head = self.head()
        ops.append_event(self.journal, self.lesson("first"), old_head)
        before = self.journal.read_bytes()
        with self.assertRaisesRegex(ops.OpsError, "Stale journal head"):
            ops.append_event(self.journal, self.lesson("second"), old_head)
        self.assertEqual(before, self.journal.read_bytes())

    def test_checkpoint_update_preserves_entire_prior_history(self):
        before = self.journal.read_bytes()
        changed = copy.deepcopy(self.request)
        changed["operation_id"] = "second-checkpoint"
        changed["payload"]["next_action"] = "A newer verified next step"
        ops.append_event(self.journal, changed, self.head())
        self.assertTrue(self.journal.read_bytes().startswith(before))
        self.assertEqual(ops.checkpoint(self.events())["next_action"], "A newer verified next step")

    def test_duplicate_ids_in_a_rehashed_journal_are_rejected(self):
        first = self.events()[0]
        duplicate = copy.deepcopy(first)
        duplicate["sequence"] = 2
        duplicate["previous_sha256"] = first["sha256"]
        duplicate["sha256"] = ops.digest(ops.canonical({k: v for k, v in duplicate.items() if k != "sha256"}))
        with self.journal.open("ab") as out:
            out.write(ops.canonical(duplicate) + b"\n")
        with self.assertRaisesRegex(ops.OpsError, "Duplicate operation ID"):
            self.events()

    def test_broken_chain_and_partial_last_line_fail_closed(self):
        ops.append_event(self.journal, self.lesson(), self.head())
        lines = self.journal.read_bytes().splitlines()
        bad = ops.parse(lines[1])
        bad["previous_sha256"] = ops.ZERO
        self.journal.write_bytes(lines[0] + b"\n" + ops.canonical(bad) + b"\n")
        with self.assertRaisesRegex(ops.OpsError, "Broken journal chain"):
            self.events()
        self.journal.write_bytes(lines[0])
        with self.assertRaisesRegex(ops.OpsError, "Incomplete journal line"):
            self.events()

    def test_published_label_without_evidence_is_rejected(self):
        bad = copy.deepcopy(self.state)
        bad["books"][0]["status"] = "published_observed"
        with self.assertRaisesRegex(ops.OpsError, "observed commit"):
            ops.validate_payload("checkpoint", bad)

    def test_public_commit_tree_can_verify_prepared_bytes_without_mutating_state(self):
        original = copy.deepcopy(self.state)
        observation = ops.verify_public(self.state, "3" * 40, fetch=self.public_fetch())
        self.assertTrue(observation["repository_public"])
        self.assertEqual(observation["releases"][0]["fingerprint"], ops.release_fingerprint(self.book))
        self.assertEqual(original, self.state)

    def test_private_repo_and_truncated_or_wrong_public_tree_cannot_verify(self):
        for options in ({"private": True}, {"truncated": True}, {"wrong_blob": True}):
            with self.subTest(options=options):
                with self.assertRaises(ops.OpsError):
                    ops.verify_public(self.state, "3" * 40, fetch=self.public_fetch(**options))

    def test_old_publication_observation_does_not_promote_changed_edition(self):
        observation = ops.verify_public(self.state, "3" * 40, fetch=self.public_fetch())
        ops.append_event(self.journal, {"operation_id": "observed", "kind": "publication_observation", "payload": observation}, self.head())
        changed = copy.deepcopy(self.book)
        changed["artifacts"][0]["git_blob_sha1"] = "5" * 40
        self.assertEqual(ops.recorded_publication(changed, self.state, self.events())["status"], "prepared")
        old = ops.recorded_publication(self.book, self.state, self.events())
        self.assertEqual(old["status"], "published_observed")
        self.assertFalse(old["live_check_this_run"])

    def published_checkpoint(self, operation_id):
        request = copy.deepcopy(self.request)
        request["operation_id"] = operation_id
        book = request["payload"]["books"][0]
        book["status"] = "published_observed"
        book["publication"] = {"commit": "3" * 40,
            "evidence_url": "https://github.com/example/library/commit/" + "3" * 40,
            "method": "github-connector-public-tree"}
        return request

    def test_inline_publication_label_without_matching_observation_stays_prepared(self):
        ops.append_event(self.journal, self.published_checkpoint("legacy-published"), self.head())
        events = self.events()
        report = ops.verify_local(self.root, events)
        self.assertTrue(report["ok"])
        publication = report["publication"]["example-book"]
        self.assertEqual(publication["status"], "prepared")
        self.assertIsNone(publication["commit"])
        self.assertNotIn("Recorded public revision:", ops.handoff(ops.checkpoint(events), events, report))

    def test_observation_before_later_checkpoint_preserves_unchanged_publication(self):
        observation = ops.verify_public(self.state, "3" * 40, fetch=self.public_fetch())
        ops.append_event(self.journal, {"operation_id": "observed", "kind": "publication_observation", "payload": observation}, self.head())
        before = self.journal.read_bytes()
        ops.append_event(self.journal, self.published_checkpoint("retained-publication"), self.head())
        report = ops.verify_local(self.root, self.events())
        self.assertTrue(report["ok"])
        publication = report["publication"]["example-book"]
        self.assertEqual(publication["status"], "published_observed")
        self.assertEqual(publication["commit"], "3" * 40)
        self.assertFalse(publication["live_check_this_run"])
        self.assertTrue(self.journal.read_bytes().startswith(before))

    def test_copied_published_checkpoint_does_not_promote_changed_artifacts(self):
        request = self.published_checkpoint("legacy-published")
        ops.append_event(self.journal, request, self.head())
        observation = ops.verify_public(self.state, "3" * 40, fetch=self.public_fetch())
        ops.append_event(self.journal, {"operation_id": "observed", "kind": "publication_observation", "payload": observation}, self.head())
        self.assertEqual(ops.verify_local(self.root, self.events())["publication"]["example-book"]["status"], "published_observed")
        (self.folder / "BOOK.md").write_text("# Revised edition\nThe duck accepts.\n", encoding="utf-8")
        (self.folder / "MANIFEST.sha256").write_text(
            ops.digest((self.folder / "BOOK.md").read_bytes()) + "  BOOK.md\n", encoding="utf-8")
        request["operation_id"] = "changed-published-checkpoint"
        request["payload"]["books"][0]["artifacts"] = [self.artifact("books/example-book/BOOK.md"), self.artifact("books/example-book/MANIFEST.sha256")]
        ops.append_event(self.journal, request, self.head())
        report = ops.verify_local(self.root, self.events())
        self.assertTrue(report["ok"])
        publication = report["publication"]["example-book"]
        self.assertEqual(publication["status"], "prepared")
        self.assertIsNone(publication["commit"])
        self.assertFalse(publication["live_check_this_run"])

    def test_path_escape_and_duplicate_json_keys_are_rejected(self):
        bad = copy.deepcopy(self.state)
        bad["books"][0]["artifacts"][0]["path"] = "../private-file"
        with self.assertRaises(ops.OpsError):
            ops.validate_payload("checkpoint", bad)
        with self.assertRaisesRegex(ops.OpsError, "Duplicate JSON key"):
            ops.parse('{"status":"prepared","status":"published"}')

    def test_manifest_cannot_escape_book_directory(self):
        (self.folder / "MANIFEST.sha256").write_text("0" * 64 + "  ../../secret\n", encoding="utf-8")
        with self.assertRaises(ops.OpsError):
            ops.check_manifest(self.root, self.book)

    def test_stale_lock_is_not_automatically_bypassed(self):
        lock = self.journal.with_name("events.jsonl.lock")
        lock.write_text("unfinished writer", encoding="utf-8")
        before = self.journal.read_bytes()
        with self.assertRaisesRegex(ops.OpsError, "locked"):
            ops.append_event(self.journal, self.lesson(), self.head())
        self.assertTrue(lock.exists())
        self.assertEqual(before, self.journal.read_bytes())

    def test_lesson_text_is_data_and_readonly_handoff_leaves_files_unchanged(self):
        marker = self.root / "must-not-exist"
        request = self.lesson()
        request["payload"]["change"] = "__import__('pathlib').Path(" + repr(str(marker)) + ").touch()"
        ops.append_event(self.journal, request, self.head())
        before = {p.relative_to(self.root): p.read_bytes() for p in self.root.rglob("*") if p.is_file()}
        events = self.events()
        report = ops.verify_local(self.root, events)
        text = ops.handoff(self.state, events, report)
        after = {p.relative_to(self.root): p.read_bytes() for p in self.root.rglob("*") if p.is_file()}
        self.assertIn("prepared", text)
        self.assertIn("does not grant new permissions", text)
        self.assertFalse(marker.exists())
        self.assertEqual(before, after)

    def test_partial_scope_is_explicit(self):
        result = ops.verify_local(self.root, self.events(), "example-book")
        self.assertEqual(result["scope"], "example-book")
        with self.assertRaisesRegex(ops.OpsError, "absent"):
            ops.verify_local(self.root, self.events(), "missing-book")

    def test_cli_public_result_promotes_only_this_run_and_does_not_record_it(self):
        observation = ops.verify_public(self.state, "3" * 40, fetch=self.public_fetch())
        before = self.journal.read_bytes()
        out = io.StringIO()
        with patch.object(ops, "verify_public", return_value=observation), redirect_stdout(out):
            result = ops.main(["--root", str(self.root), "verify", "--public", "--commit", "3" * 40])
        self.assertEqual(result, 0)
        report = json.loads(out.getvalue())
        self.assertEqual(report["publication"]["example-book"]["status"], "published_verified_this_run")
        self.assertEqual(before, self.journal.read_bytes())
        self.assertEqual(ops.verify_local(self.root, self.events())["publication"]["example-book"]["status"], "prepared")

    def test_cli_public_failure_does_not_emit_success(self):
        out, err = io.StringIO(), io.StringIO()
        with patch.object(ops, "verify_public", side_effect=ops.OpsError("Public artifact mismatch")), redirect_stdout(out), redirect_stderr(err):
            result = ops.main(["--root", str(self.root), "verify", "--public", "--commit", "3" * 40])
        self.assertEqual(result, 2)
        self.assertNotIn("published_verified_this_run", out.getvalue())
        self.assertIn("Public artifact mismatch", err.getvalue())

    def test_selected_source_without_artifacts_is_not_a_successful_release_check(self):
        request = copy.deepcopy(self.request)
        request["operation_id"] = "source-only"
        request["payload"]["books"][0]["artifacts"] = []
        request["payload"]["books"][0]["status"] = "source_selected"
        ops.append_event(self.journal, request, self.head())
        report = ops.verify_local(self.root, self.events(), "example-book")
        self.assertFalse(report["ok"])
        self.assertEqual(report["checked_artifacts"], 0)


if __name__ == "__main__":
    unittest.main(verbosity=2)
