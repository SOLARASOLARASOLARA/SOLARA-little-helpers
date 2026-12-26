import copy
import json
import tempfile
import unittest
from pathlib import Path
from memory import load, retrieve, packet

BASE = Path(__file__).with_name("records.json")

class TestMemory(unittest.TestCase):
    def setUp(self):
        self.raw = json.loads(BASE.read_text())
        self.records = load(BASE)

    def check(self, raw):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "records.json"
            p.write_text(json.dumps(raw))
            return load(p)

    def test_map(self):
        self.assertEqual(retrieve(self.records, "build a map")[0]["id"], "map-work")

    def test_claim(self):
        self.assertEqual(retrieve(self.records, "investigate claim")[0]["id"], "investigate-claim")

    def test_unknown(self):
        self.assertEqual(retrieve(self.records, "zzqxy"), [])
        self.assertEqual(retrieve(self.records, "the a"), [])

    def test_private(self):
        r = copy.deepcopy(self.raw["records"][0])
        r.update(id="private-example", visibility="private", title="secretmarker")
        self.raw["records"].append(r)
        rows = self.check(self.raw)
        self.assertEqual(retrieve(rows, "secretmarker"), [])
        self.assertEqual(retrieve(rows, "secretmarker", True)[0]["id"], "private-example")

    def test_new_revision(self):
        r = copy.deepcopy(self.raw["records"][0])
        r.update(revision=2, supersedes=1, title="amended procedure")
        self.raw["records"].append(r)
        rows = self.check(self.raw)
        self.assertEqual(len(rows), len(self.records))
        self.assertEqual(retrieve(rows, "amended")[0]["revision"], 2)

    def test_bad_revision(self):
        r = copy.deepcopy(self.raw["records"][0])
        r.update(revision=3, supersedes=2)
        self.raw["records"].append(r)
        with self.assertRaises(ValueError):
            self.check(self.raw)

    def test_no_private_promotion(self):
        self.raw["records"][0]["visibility"] = "private"
        r = copy.deepcopy(self.raw["records"][0])
        r.update(revision=2, supersedes=1, visibility="public")
        self.raw["records"].append(r)
        with self.assertRaises(ValueError):
            self.check(self.raw)

    def test_packet_budget(self):
        result = packet(self.records, 1000)
        self.assertLessEqual(len(result), 1000)
        self.assertIn("not authority", result)

    def test_bad_limit(self):
        with self.assertRaises(ValueError):
            retrieve(self.records, "map", limit=0)

if __name__ == "__main__":
    unittest.main()
