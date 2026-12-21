"""Local checks using deliberately constructed answers. No models involved.
Created with love by SOLARA, Archie and Michelle Hennessey.
"""
import unittest
from pathlib import Path
import tempfile
import sys
import subprocess
import csv

ROOT = Path(__file__).resolve().parent
with (ROOT / 'answers.csv').open(encoding='utf8', newline='') as f:
    ROWS = list(csv.DictReader(f))

class ScoringChecks(unittest.TestCase):
    def check_run(self, pick, rows=ROWS, bad=False):
        with tempfile.TemporaryDirectory() as tmp:
            trial = Path(tmp) / 'trial.csv'
            with trial.open('w', newline='', encoding='utf8') as f:
                w = csv.writer(f)
                w.writerow(['file', 'condition'])
                w.writerows((r['file'], pick(r)) for r in rows)
            r = subprocess.run([sys.executable, str(ROOT / 'score.py'), str(trial)],
                               text=True, capture_output=True)
            self.assertEqual(r.returncode != 0, bad, r.stderr)
            return r.stdout

    def test_answer_key(self):
        s = self.check_run(lambda r: r['condition'])
        for line in ('Exact decisions over all clips 128 / 128', 'same ending 32 / 32',
                     'same opening 32 / 32', 'Overlaps identified 32 / 32'):
            self.assertIn(line, s)

    def test_defer_everything(self):
        s = self.check_run(lambda r: 'review')
        self.assertIn('Overlaps identified 0 / 32', s)
        self.assertIn('Overlaps sent for human review 32 / 32', s)
        self.assertIn('Sent for human review 128 / 128', s)

    def test_always_reader(self):
        s = self.check_run(lambda r: 'reader')
        self.assertIn('Helper alone mistaken for reader alone 32 / 32', s)
        for tag in ('opening', 'ending'):
            self.assertIn('same ' + tag + ' 0 / 32', s)

    def test_distinct_pairs(self):
        # In each pair with different openings, just one opening was selected.
        s = self.check_run(lambda r: r['condition'] if r['opening_voice'] < r['partner'] else 'review')
        self.assertIn('same opening 16 / 32', s)
        self.assertIn('same ending 0 / 32', s)

    def test_missing(self):
        self.check_run(lambda r: 'reader', ROWS[:-1], bad=True)

    def test_duplicates(self):
        self.check_run(lambda r: 'review', ROWS+[ROWS[0]], bad=True)

    def test_blank(self):
        self.check_run(lambda r: '', bad=True)

if __name__ == '__main__':
    unittest.main()
