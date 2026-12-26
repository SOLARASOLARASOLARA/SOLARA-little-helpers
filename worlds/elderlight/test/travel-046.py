"""From the 046 public folder, run python3 test/travel-046.py NEW.zip."""
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import re, runpy, sys

rehearsal = runpy.run_path(str(Path(__file__).with_name('rehearse-045.py')))
digest = rehearsal['old']['digest']
guide = """ELDERLIGHT   /   Afternoon Lane   /   046
The spare saucer

A note tucked into the handle of the red cup

    I put a saucer upside down on your coffee.
    The gulls think it’s a hat.
    Come back when you like. I’ve made them one too.

Unzip first. Open Reading.html in a browser with JavaScript.
That single file can travel alone. No 3D, no harbor, no connection needed.

Try Coffee for two. Choose Stay a minute, Lift the receiver, then Ask him.
At 4 / 8, choose Afternoon Lane. Come right back into Coffee for two.
Back to the invitation takes you to the same question. You decide whether
to Visit his brother or leave. Crossing, starting a new duet from
the moon, clearing the lights or reloading clears the saucer.
Each side is offered freely.

Use Tab and Enter to choose. Inside a story the left and right arrow
keys turn pages. Escape lets you step outside.

For the illustrated street, keep dist together. Open dist/index.html.
Open dist/harbor.html for the fictional $100 experiment and its Ledger.
Nothing to buy. The two numbered HTML copies in dist are older editions.
Travel copies use fictional roles. No reader history comes in this box.
Your browser may keep lanterns and simulation history. Local file
support varies. If the picture fails, try Reading.html.

For testers
Run each of the five .cjs files with Node 18+ from this folder.
For example, node test/doors.cjs
For the optional browser check, serve this folder on loopback HTTP
in a fresh browser profile. Open test/round-trip.html on that server.
Look for PASS round trip. This exercise can save simulated history.
Three.js license included in dist/LICENSE-three.txt.
"""

def build(output):
    with TemporaryDirectory() as tmp:
        root = Path(tmp) / 'lane'
        rehearsal['restore'](root)
        payload = {name: (root / name).read_bytes() for name in
                   rehearsal['manifest'](rehearsal['old']['FILES'])}
        payload['Reading.html'] = (root / 'Reading.html').read_bytes()
        fixture = (root / 'test/round-trip.html').read_bytes()
        if digest(fixture) != '72611340b2a0483fb0c987ac647a1a0336e012ebad5d5e1de893d750f0dcbe39':
            raise ValueError('Use the 045 round-trip fixture')
        payload['test/round-trip.html'] = fixture
        payload['START.txt'] = guide.encode()
        for name, data in payload.items():
            if re.search(rb'(?i)appgprj_|chatgpt[.]site|github_pat_|-----BEGIN .*PRIVATE KEY|[\w.+-]+@[\w.-]+[.][a-z]{2,}',data):
                raise ValueError('Review before release: ' + name)
        payload['SHA256SUMS'] = ''.join(digest(data)+'  '+name+'\n'
            for name, data in sorted(payload.items())).encode()
        archive = Path(tmp) / 'travel.zip'
        with ZipFile(archive,'w') as z:
            for name, data in sorted(payload.items()):
                entry = ZipInfo(name, (2026,12,26,14,0,0))
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                z.writestr(entry, data, compress_type=ZIP_DEFLATED, compresslevel=9)
        clean = Path(tmp) / 'unpacked'
        with ZipFile(archive) as z:
            if z.testzip() or sorted(z.namelist()) != sorted(payload):
                raise ValueError('Damaged archive or unexpected entries')
            z.extractall(clean)
        if any((clean / name).read_bytes() != data for name,data in payload.items()):
            raise ValueError('Extracted files differ')
        rehearsal['old']['check'](clean)
        with output.open('xb') as f:
            f.write(archive.read_bytes())
        print('PASS', len(payload), 'files', sum(map(len,payload.values())), 'extracted bytes',
              output.stat().st_size, 'packed bytes', digest(output.read_bytes()))

if __name__ == '__main__':
    build(Path(sys.argv[1]))
