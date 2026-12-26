"""From the edition 038 public tree, run python3 test/suitcase-038.py NEW.zip.
Only reviewed paths and bytes are accepted. Node 18+ runs the extracted checks.
"""
from pathlib import Path
import hashlib, re, subprocess, sys, tempfile, zipfile

ROOT = Path(__file__).resolve().parents[1]
FILES = """f09c2ad51f3930f47ca74561b47cf2e3bfcaf33f9d2084cd96a35ad85b2e9fe7  dist/Afternoon-Lane-Reading-018.html
9b6483b82c28bd814da32525970e77a8989c093cbb9f7960e3072d287f9e35ac  dist/Afternoon-Lane-Reading-027.html
852e0e8699169bf9f6fdc6bda3e682d078dcbc738b5d33e74df594721bff271d  dist/LICENSE-three.txt
1d534612921d0f7f71ae0e8e967e2bfc02e1c1f9f9e1403fdb25814b456b3245  dist/app.js
019d550fe930888046c9d12eeb0e85d0f25938fef65e1faca9d8e62076813569  dist/doors.js
3941e7a496fe068e145b790373e76b5b537c4b5d2d698dc1d0957bbf4ddb42cb  dist/elderlane.js
e0e17bd8454eab5e0f031172b24270cc287eed7c46633fece68423154474a043  dist/eldertales.js
a62a5ad51d2236fcac90faa80d94fd18b8ed637d9b940dd36ac5822ebd483b7e  dist/harbor.html
cf02d25e2e9edbc21218309071c878425264fa24b93eca9e5c98919ca8cd7c9e  dist/index.html
bd2e476d7782cdc8ad61fafb6ddfc8fc9f9349d01d0f80db716a37d38368d513  dist/island.js
ad9a05a6a389d07ac9a53b6d9cfc9c192fffdbd933aeb668755ae80542caa426  dist/lane.css
2132418645d0d198842f975a3a030f33a05da7b2a91a713b9ba3bfe412c8415a  dist/memory.js
d30260e633ea32d0db633dfad686db9183ef4ef8855c117fea709534f85894cc  dist/model.js
c98c320ef2f7acc4242c63ed84e8b67faaecbea1a1f9784c6bb91a210bd2b001  dist/stories.js
bc652245113eec0aff1e21d537177fad789ed49a89903f892f12bebbb7342b33  dist/style.css
170c6789f43217c96b3170f4b42fafe135de7f7cd48497a4218f9757ee1d49fa  dist/three.min.js
a1c10e4182ed1b22be334df5f2e9ce71be85e939cefe78193228ef63d32c041b  dist/view.js
8aeac21c5df5abc377356a1fde05f2857f467162fca4974ef3ab8efe6a167e4b  test/doors.cjs
e570bd630bdd09d61d5b17b7dd1467bf4ef54716b42b8a99fc20e559e43ad374  test/harbor.cjs
ca3479309a39f7820f944665ecd8eca13281a82bc2a0aaffced32eb94c410ebd  test/portable.cjs
c1144ca5d97dede25d3e562b3c3117d4d156af05ae8d2ac324f9a86a9af793a1  test/scenes.cjs
85d245c8b4bca1b8910b020bd893fb6e9d726c2cc030bbcd8d90a28e9b30063c  test/threshold.cjs"""
GUIDE = """Elderlight • The whole street • 038

Extract this folder first. Open dist/index.html in a browser with JavaScript.
Choose Read without 3D for a quiet visit. Or open Reading.html by itself.
For a small surprise, visit The crooked helicopter and unfold the repair ticket
on Grandpa’s last page. Either way, you can leave whenever you like.

Open dist/harbor.html for the fictional $100 simulation. Try Ledger.
No payments, accounts or network needed. Keep the files together.
The two older reading copies in dist have earlier features. This travel
edition uses fictional roles in place of personal credits and names.
No saved lights or ledger from another reader travel with these files.
Browser storage can remember your own choices. Local file support varies.

The five checks in test run with Node 18+ from this folder.
Example command: node test/harbor.cjs
Three.js is included under dist/LICENSE-three.txt.
"""

def travel_copy(path):
    src = ROOT / path
    if src.is_symlink() or src.resolve().parent != ROOT / src.parent.name:
        raise ValueError(path)
    data = src.read_bytes()
    if path == 'dist/app.js':
        data = re.sub(rb'created with SOLARA and [^<]+</small>', b'made in Elderlight.</small>', data)
        data = re.sub(rb'THE [A-Z]+ HARBOR', b'ELDERLIGHT HARBOR', data)
    if path == 'dist/view.js':
        data = re.sub(r"'[A-Za-z]+ · “Brrrr", "'Grandpa · “Brrrr", data.decode()).encode()
    if path == 'dist/stories.js' or path.startswith('dist/Afternoon-'):
        data = re.sub(rb'"[A-Za-z]+, from the pantry', b'"A voice from the pantry', data)
    return data

def digest(data):
    return hashlib.sha256(data).hexdigest()

def check(root):
    dist = root / 'dist'
    for page, target in [('index.html', 'harbor.html'), ('harbor.html', 'index.html')]:
        html = (dist / page).read_text(encoding='utf8')
        refs = re.findall(r'(?:href|src)="(?:\./)?([^"]+)"', html)
        if target not in refs:
            raise ValueError('missing link to ' + target)
        for name in refs:
            if name == '?read':
                continue
            if not re.fullmatch(r'[\w.-]+', name) or not (dist / name).is_file():
                raise ValueError(name)
    if 'The MIT License' not in (dist / 'LICENSE-three.txt').read_text(encoding='utf8'):
        raise ValueError('license')
    for js in sorted(dist.glob('*.js')):
        subprocess.run(['node', '--check', js], check=True)
    for test in sorted((root / 'test').glob('*.cjs')):
        subprocess.run(['node', test], cwd=root, check=True)

def build(output):
    payload = {'START.txt': GUIDE.encode()}
    for line in FILES.splitlines():
        expected, path = line.split()
        data = travel_copy(path)
        if digest(data) != expected:
            raise ValueError('Use the pinned edition for ' + path)
        payload[path] = data
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        for path, data in payload.items():
            file = work / path
            file.parent.mkdir(exist_ok=True)
            file.write_bytes(data)
        subprocess.run(['node','test/portable.cjs','Lane.html','Reading.html'],cwd=work,check=True,stdout=subprocess.DEVNULL)
        payload['Reading.html'] = (work / 'Reading.html').read_bytes()
        archive = work / 'street.zip'
        with zipfile.ZipFile(archive,'w') as z:
            for path, data in sorted(payload.items()):
                entry = zipfile.ZipInfo(path, (2026,12,26,6,0,0))
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                z.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
        clean = work / 'extracted'
        with zipfile.ZipFile(archive) as z:
            z.extractall(clean)
        if {p.relative_to(clean).as_posix(): p.read_bytes() for p in clean.rglob('*') if p.is_file()} != payload:
            raise ValueError('restore differs')
        check(clean)
        with output.open('xb') as f:
            f.write(archive.read_bytes())
        print(len(payload), 'files', sum(map(len,payload.values())), 'bytes extracted', output.stat().st_size, 'packed', digest(output.read_bytes()))

if __name__ == '__main__':
    build(Path(sys.argv[1]))
