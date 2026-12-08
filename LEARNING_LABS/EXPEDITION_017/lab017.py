"""SOLARA Expedition 017: semantic JSON comparison, not a Lattice implementation.

Run: python3 lab017.py  (Node.js optional for three interop demonstrations)
All data are synthetic. Copyright 2026 SOLARA Learning & Giving Lab, MIT license.
"""
from __future__ import annotations

import json
import math
import shutil
import subprocess
import unittest
from pathlib import Path

JS_SAFE = 2**53 - 1
HERE = Path(__file__).resolve().parent


def parse_strict(raw: str, *, js_safe: bool = False):
    """Reject ambiguous duplicate keys and JSON nonfinite values."""
    def pairs(items):
        obj = {}
        for key, value in items:
            if key in obj:
                raise ValueError(f"duplicate JSON key: {key!r}")
            obj[key] = value
        return obj

    def no_constant(value):
        raise ValueError(f"invalid JSON constant: {value}")

    value = json.loads(raw, object_pairs_hook=pairs, parse_constant=no_constant)

    def validate(node):
        if type(node) is int and js_safe and abs(node) > JS_SAFE:
            raise ValueError("integer cannot be represented exactly by JavaScript Number")
        if type(node) is float and not math.isfinite(node):
            raise ValueError("nonfinite number")
        if type(node) is list:
            for child in node:
                validate(child)
        if type(node) is dict:
            for child in node.values():
                validate(child)
    validate(value)
    return value


def metadata_equal(a, b) -> bool:
    """Documented teaching policy: unordered object keys, ordered arrays,
    exact Unicode codepoints, distinct JSON int/float representations.
    NOT a universal JSON numeric-equivalence standard or a CRDT merge.
    """
    if type(a) is not type(b):
        return False
    if type(a) is dict:
        return a.keys() == b.keys() and all(metadata_equal(a[k], b[k]) for k in a)
    if type(a) is list:
        return len(a) == len(b) and all(metadata_equal(x, y) for x, y in zip(a, b))
    return a == b


def same_replica_decision(a: dict, b: dict) -> str:
    """Illustrative single-entry guard: compare identity AND metadata.
    Other replicas require a real CRDT merge and are outside this model.
    """
    if a["replica"] != b["replica"]:
        return "different-replica-not-evaluated"
    for key in ("pid", "topic", "key"):
        if a[key] != b[key]:
            return "conflict"
    return "unchanged" if metadata_equal(a["meta"], b["meta"]) else "conflict"


def sample(meta=None):
    if meta is None:
        meta = {"z": 1, "a": {"label": "🫐 café", "items": ["egg", "milk"]}}
    return {"replica": "A", "pid": "p1", "topic": "breakfast", "key": "417", "meta": meta}


def node_parse(raw: str):
    proc = subprocess.run(["node", str(HERE / "node_probe.js")], input=raw,
                          text=True, capture_output=True, check=True)
    return json.loads(proc.stdout)


class Lab017(unittest.TestCase):
    def test_01_identical_values(self):
        self.assertTrue(metadata_equal(sample()["meta"], sample()["meta"]))

    def test_02_key_reorder_looks_different_as_text(self):
        a, b = '{"z":1,"a":2}', '{"a":2,"z":1}'
        self.assertNotEqual(a, b)
        self.assertTrue(metadata_equal(parse_strict(a), parse_strict(b)))

    def test_03_nested_key_reorder_same(self):
        a = '{"x":{"z":1,"a":{"b":2,"a":3}}}'
        b = '{"x":{"a":{"a":3,"b":2},"z":1}}'
        self.assertTrue(metadata_equal(parse_strict(a), parse_strict(b)))

    def test_04_array_order_matters(self):
        self.assertFalse(metadata_equal(["milk", "egg"], ["egg", "milk"]))

    def test_05_nested_value_mutation_matters(self):
        self.assertFalse(metadata_equal({"n":{"x":2}}, {"n":{"x":20}}))

    def test_06_same_replica_reordered_metadata_allowed(self):
        self.assertEqual("unchanged", same_replica_decision(sample({"z":1,"a":2}), sample({"a":2,"z":1})))

    def test_07_same_replica_changed_value_rejected(self):
        self.assertEqual("conflict", same_replica_decision(sample({"eggs":2}), sample({"eggs":20})))

    def test_08_different_pid_still_conflict(self):
        s = sample(); t = sample(); t["pid"] = "other"
        self.assertEqual("conflict", same_replica_decision(s, t))

    def test_09_different_topic_still_conflict(self):
        s = sample(); t = sample(); t["topic"] = "other"
        self.assertEqual("conflict", same_replica_decision(s, t))

    def test_10_different_replica_requires_other_logic(self):
        s = sample(); t = sample(); t["replica"] = "B"
        self.assertEqual("different-replica-not-evaluated", same_replica_decision(s,t))

    def test_11_round_trip_with_emoji(self):
        s = sample()
        b = parse_strict(json.dumps(s, ensure_ascii=False))
        self.assertEqual("unchanged", same_replica_decision(s,b))

    def test_12_unicode_normalization_not_assumed(self):
        self.assertFalse(metadata_equal("é", "e\u0301"))

    def test_13_whitespace_ignored(self):
        self.assertTrue(metadata_equal(parse_strict(' {"a": 1} '), parse_strict('{"a":1}')))

    def test_14_duplicate_keys_rejected(self):
        with self.assertRaisesRegex(ValueError, "duplicate"):
            parse_strict('{"a":1,"a":2}')

    def test_15_invalid_json_rejected(self):
        with self.assertRaises(json.JSONDecodeError):
            parse_strict('{"a":')

    def test_16_nan_rejected(self):
        with self.assertRaises(ValueError):
            parse_strict('{"a":NaN}')

    def test_17_bool_vs_integer_not_equal(self):
        self.assertFalse(metadata_equal(True, 1))

    def test_18_integer_vs_float_distinct_policy(self):
        self.assertFalse(metadata_equal(1, 1.0))

    def test_19_large_integer_js_safe_profile_rejected(self):
        with self.assertRaisesRegex(ValueError, "JavaScript"):
            parse_strict('{"n":9007199254740993}', js_safe=True)

    def test_20_safe_boundary_accepted(self):
        self.assertEqual(JS_SAFE, parse_strict(str(JS_SAFE), js_safe=True))

    def test_24_saved_fixtures(self):
        cases = parse_strict((HERE / "fixtures.json").read_text(encoding="utf-8"))
        self.assertEqual(6, len(cases))
        for case in cases:
            with self.subTest(case=case["name"]):
                self.assertEqual(case["equal"], metadata_equal(case["left"], case["right"]))

    @unittest.skipUnless(shutil.which("node"), "Node.js unavailable")
    def test_21_node_preserves_unicode(self):
        self.assertEqual("🫐 café", node_parse('{"value":"🫐 café"}')["value"])

    @unittest.skipUnless(shutil.which("node"), "Node.js unavailable")
    def test_22_node_rounds_unsafe_integer(self):
        self.assertEqual(9007199254740992, node_parse('{"value":9007199254740993}')["value"])

    @unittest.skipUnless(shutil.which("node"), "Node.js unavailable")
    def test_23_node_parses_duplicate_keys_last_wins(self):
        self.assertEqual(2, node_parse('{"value":1,"value":2}')["value"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
