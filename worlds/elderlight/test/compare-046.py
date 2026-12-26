"""Compare two local Elderlight trees without printing either edition's text.

python3 compare-046.py EXTRACTED_046 SITE_ROOT [PUBLIC_OUTPUT SITE_OUTPUT]
Optional output roots each contain lane.html, reading.html and ledger/.
This checks the specific publication differences observed for 046.
Use trusted local inputs. It neither runs their code nor creates files.
"""
import re
import sys
from pathlib import Path

# The strings on both sides of each slot must match down to the byte.
# Only plain words and the punctuation needed by that slot may vary.
voice = ('"', 'A voice', ' from the pantry.', r'[A-Za-z]+,')
credit = r"[A-Za-z ]+(?:'|’)s love"
notes = ('<br>', 'Made with love in Elderlight', '.</p><button id="forget"', credit)
slots = {
    'stories.js': [voice],
    'Afternoon-Lane-Reading-018.html': [voice],
    'Afternoon-Lane-Reading-027.html': [voice],
    'doors.js': [notes],
    'view.js': [("','", 'Grandpa', ' · “Brrrr', r'[A-Za-z]+')],
    'app.js': [
        ('Door into ', 'the toy', ' workshop', r'[A-Za-z]+’s'),
        ('r160 · ', 'made with love in Elderlight', '.</small>', credit),
        (r'class=\"tag\">', 'ELDERLIGHT', ' HARBOR</div>', r'[A-Z a-z]+'),
    ],
}

def files(root):
    return {p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file()}

def check(ok, label):
    if not ok:
        raise SystemExit('FAIL ' + label)

def compare(left, right, name, rules):
    a, b = ( (root / name).read_bytes() for root in (left, right) )
    for before, public, after, pattern in rules:
        prefix, suffix = before.encode(), after.encode()
        original = prefix + public.encode() + suffix
        regex = re.escape(prefix) + b'(' + pattern.encode() + b')' + re.escape(suffix)
        hits = list(re.finditer(regex, b))
        check(a.count(original) == 1 and len(hits) == 1, name + ' slot')
        start, end = hits[0].span(1)
        check(b[start:end] != public.encode(), name + ' expected variation')
        b = b[:start] + public.encode() + b[end:]
    check(a == b, name + ' outside slots')

def main(args):
    check(len(args) in (2, 4), 'see usage in module docstring')
    a, b = [Path(x) / 'dist' for x in args[:2]]
    names = files(a)
    check(len(names) == 17 and names == files(b) and slots.keys() <= names, 'inventory')
    for name in sorted(names):
        compare(a, b, name, slots.get(name, []))
    print('PASS 17 dist files, only eight editorial slots in six files vary')
    if len(args) == 4:
        a, b = map(Path, args[2:])
        for name in ('lane.html', 'reading.html'):
            compare(a, b, name, [voice, notes])
        check((a / 'reading.html').read_bytes() == (Path(args[0]) / 'Reading.html').read_bytes(),
              'frozen reading copy')
        names = files(a / 'ledger')
        check(len(names) == 12 and names == files(b / 'ledger'), 'ledger inventory')
        for name in sorted(names):
            compare(a / 'ledger', b / 'ledger', name, [])
        print('PASS both exports, frozen Reading.html and 12 identical simulation files')

if __name__ == '__main__':
    main(sys.argv[1:])
