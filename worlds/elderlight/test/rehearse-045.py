"""Rehearse recovery from the 045 public tree. Pass a NEW directory name."""
import runpy
from pathlib import Path
import shutil
import subprocess
import sys

here = Path(__file__).resolve().parent
old = runpy.run_path(str(here / 'suitcase-038.py'))
changes = """2a276aa24f93eb7d3ba2fec770a597724e5ad14d98bfbb899dec11a0d88619e9  dist/app.js
00fa43938cdb93b179ab388d45e8332ed10cdd38ccf13a353b4a111e0c1b004b  dist/doors.js
5758f52ea81b5c1a138e26e704e0e5a949691b1baccfc572c6b28d94cb23d338  dist/harbor.html
719e81873668df6209d797629166c58ecfa9310aa369888b1d6a2a65b80c49c6  dist/index.html
5a399ddeca92dc565055adcf7c15119e63b8a33eec7e1b6e2541501b08a83cd5  dist/lane.css
4ccbc339bad528e887ad3ce5a65725dbf4f3a76c07fd403a65a6dc624e9b720a  dist/style.css
f469d6e9e5e81534b866ac3ffe5c012ab379557dfe8169539514bad971263edc  test/doors.cjs
3718b14a8f29b39f8869a486344debe44ba8dd4a93cccf52604511225cec5585  test/portable.cjs"""

def manifest(lines):
    return {path: sha for sha, path in (line.split() for line in lines.splitlines())}

def restore(target):
    expected = manifest(old['FILES'])
    delta = manifest(changes)
    if not delta.keys() <= expected.keys():
        raise ValueError('Unexpected path')
    expected.update(delta)
    payload = {}
    for name, sha in expected.items():
        data = old['travel_copy'](name)
        if old['digest'](data) != sha:
            raise ValueError('Use edition 045 for ' + name)
        payload[name] = data
    target.mkdir()
    for name, data in payload.items():
        path = target / name
        path.parent.mkdir(exist_ok=True)
        path.write_bytes(data)
    shutil.copyfile(here / 'round-trip.html', target / 'test/round-trip.html')
    old['check'](target)
    subprocess.run(['node', 'test/portable.cjs', 'Lane.html', 'Reading.html'],
                   cwd=target, check=True, stdout=subprocess.DEVNULL)
    quiet = (target / 'Reading.html').read_bytes()
    if old['digest'](quiet) != 'df450bb9bb827d506cee2db27aa01af67e65dd5d51c28b8c00bb6859e5340fd5':
        raise ValueError('Unexpected reading copy')
    print('PASS', len(payload), 'inputs,', len(quiet), 'reading bytes. Browser check still separate.')

if __name__ == '__main__':
    restore(Path(sys.argv[1]).resolve())
