"""Score the four endings and report human review separately.
Run python3 score.py your_filled_guesses.csv with Python 3.8 or later.
Created with love by SOLARA, Archie and Michelle Hennessey.
"""
import sys
import csv
from pathlib import Path
from collections import Counter, defaultdict

def load(filename):
    items = {}
    with open(filename, encoding='utf-8-sig', newline='') as f:
        reader = csv.DictReader(f)
        if not {'file', 'condition'} <= set(reader.fieldnames or []):
            raise ValueError('Supply file and condition columns.')
        for row in reader:
            name = (row['file'] or '').strip()
            if not name or name in items:
                raise ValueError('Missing or repeated filename ' + name)
            items[name] = row
    return items

def run(path):
    truth = load(Path(__file__).with_name('answers.csv'))
    guesses = load(path)
    if set(truth) != set(guesses):
        raise ValueError('Supply each filename in guesses.csv exactly once.')
    terms = ['reader', 'helper', 'together', 'unfinished', 'review']
    counts = defaultdict(Counter)
    starts = defaultdict(dict)
    ends = defaultdict(dict)
    for k, row in truth.items():
        label = row['condition']
        pred = (guesses[k]['condition'] or '').strip().lower()
        if pred not in terms:
            raise ValueError('Use a listed condition or review. Check ' + k)
        counts[label][pred] += 1
        if label in ('reader', 'helper'):
            starts[row['matched_set']][label] = pred
            last = row['opening_voice'] if label == 'reader' else row['partner']
            ends[(row['phrase'], row['gap_ms'], last)][label] = pred
    print('Rows = actual. Columns = predicted.')
    print(' ' * 11 + ''.join('%12s' % z for z in terms))
    for a in terms[:-1]:
        print(('%-11s' % a) + ''.join('%12d' % counts[a][b] for b in terms))
    print('Exact decisions over all clips', sum(counts[a][a] for a in terms[:-1]), '/', len(truth))
    print('Sent for human review', sum(c['review'] for c in counts.values()), '/', len(truth))
    for title, a, b in [
        ('Helper alone mistaken for reader alone', 'helper', 'reader'),
        ('Reader alone mistaken for helper alone', 'reader', 'helper'),
        ('Unfinished mistaken for reader alone', 'unfinished', 'reader'),
        ('Overlaps identified', 'together', 'together'),
        ('Overlaps sent for human review', 'together', 'review')]:
        print(title, counts[a][b], '/', sum(counts[a].values()))
    for label, pairs in [('same opening', starts), ('same ending', ends)]:
        correct = sum(p['reader'] == 'reader' and p['helper'] == 'helper'
                      for p in pairs.values())
        print('Both solo takes correct with the ' + label, correct, '/', len(pairs))

if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Run python3 score.py your_filled_guesses.csv')
    try:
        run(sys.argv[1])
    except (OSError, ValueError) as e:
        sys.exit(str(e))
