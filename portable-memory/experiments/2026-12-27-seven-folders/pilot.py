"""Test chapter retrieval. Use python3 pilot.py in the repository or supply the book.md path."""
from pathlib import Path
from tempfile import TemporaryDirectory
from hashlib import sha256
import csv, re, sys

here = Path(__file__).resolve().parent
book = Path(sys.argv[1]) if len(sys.argv) > 1 else here.parents[2] / 'books/imaginary-friends/01-the-day-we-all-got-an-archie/book.md'
source = book.read_bytes()
if sha256(source).hexdigest() != '9f550d7dcbbab48847de38c23c8cf5bd69eb3f02a504c14d8658017880cd373b':
    raise SystemExit('Different source. Use the first edition linked in README.md.')
chapters = re.split(r'(?m)(?=^# )', source.decode())[1:]
assert len(chapters) == 7
title = 'The light under the wall'
# A key fixed from the original book. The reader gets only the title and cue.
cases = {
    'unique': ('“When I’m your imaginary friend, am I allowed to have one of my own?”', '“Of course you are.”'),
    'repeated': ('“Here I am.”', 'ambiguous (2)'),
    'elsewhere': ('“What did I say after that?”', 'absent in chapter')
}

def chapter_path(index):
    return f'box{index + 1}/page.md'

def read_clue(folder, method, memory):
    chapter, cue = memory.split('\t')
    if method == 'scan':
        paths = sorted(folder.glob('box*/page.md'))
    else:
        cards = [folder / 'catalog.tsv']
        if method == 'all cards':
            cards.extend(sorted(folder.glob('*/catalog.tsv')))
        paths = []
        for card in cards:
            if card.exists():
                label, route = card.read_text().strip().split('\t')
                if label == chapter and folder / route not in paths:
                    paths.append(folder / route)
    for opens, path in enumerate(paths, 1):
        lines = [s for s in path.read_text().splitlines() if s]
        if lines[0] != '# ' + chapter:
            continue
        hits = [i for i, line in enumerate(lines) if line == cue]
        if not hits:
            return 'absent in chapter', opens
        if len(hits) > 1:
            return f'ambiguous ({len(hits)})', opens
        return lines[hits[0] + 1], opens
    return 'unresolved', len(paths)

placements = ['current at root', 'current nested', 'old at root + current nested', 'old at root only', 'no catalog']
methods = ['root only', 'all cards', 'scan']
rows = []
for shift in range(7):
    for placement in placements:
        with TemporaryDirectory(dir=here) as tmp:
            folder = Path(tmp)
            for i, chapter_text in enumerate(chapters):
                path = folder / chapter_path((i + shift) % 7)
                path.parent.mkdir()
                path.write_text(chapter_text)
            current = f'{title}\t{chapter_path((6 + shift) % 7)}\n'
            old = f'{title}\t{chapter_path(6)}\n'
            if placement == 'current at root':
                (folder / 'catalog.tsv').write_text(current)
            if 'old at root' in placement:
                (folder / 'catalog.tsv').write_text(old)
            if 'current nested' in placement:
                (folder / 'notes').mkdir()
                (folder / 'notes/catalog.tsv').write_text(current)
            for method in methods:
                for case, (cue, key) in cases.items():
                    result, opens = read_clue(folder, method, title + '\t' + cue)
                    rows.append([shift, placement, method, case, result, int(result == key), opens])

with (here / 'runs.csv').open('w', newline='') as output:
    writer = csv.writer(output, lineterminator='\n')
    writer.writerow(['shift', 'placement', 'method', 'case', 'response', 'correct', 'chapter_opens'])
    writer.writerows(rows)
print('book.md SHA-256', sha256(source).hexdigest())
print('Results per 7 layouts including original. Ordered unique, repeated, elsewhere.')
for placement in placements:
    for method in methods:
        group = [r for r in rows if r[1:3] == [placement, method]]
        scores = [sum(r[-2] for r in group if r[3] == case) for case in cases]
        opens = sum(r[-1] for r in group if r[3] == 'unique')
        errors = sum(1 for r in group if not r[-2] and r[4] != 'unresolved')
        print(f'{placement:30} {method:10} {scores}  opens={opens:2} wrong claims={errors}')
