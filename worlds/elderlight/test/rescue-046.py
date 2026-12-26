"""Check a frozen Elderlight 046 ZIP offline. Optionally restore to a new folder."""
import argparse
from hashlib import sha256
from io import BytesIO
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

PIN = '1d329c2ea020154bbd5278a7a27ac799d06db1bdcc153e782b46203392e7b742'


def check(root):
    lines = (root / 'SHA256SUMS').read_text(encoding='ascii').splitlines()
    expected = {p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file()}
    expected.remove('SHA256SUMS')
    for line in lines:
        digest, name = line.split('  ', 1)
        if name not in expected or sha256((root / name).read_bytes()).hexdigest() != digest:
            raise SystemExit('Unexpected or changed file: ' + name)
        expected.remove(name)
    if expected or len(lines) != 25:
        raise SystemExit('Incomplete release')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path)
    parser.add_argument('--to', type=Path, help='New directory. Its parent must exist.')
    parser.add_argument('--test', action='store_true', help='Run bundled checks with Node 18+')
    args = parser.parse_args()
    data = args.archive.read_bytes()
    if sha256(data).hexdigest() != PIN:
        raise SystemExit('Wrong or damaged ZIP. Nothing unpacked.')
    with TemporaryDirectory() as temp:
        work = Path(temp)
        root = work / 'street'
        with ZipFile(BytesIO(data)) as archive:
            archive.extractall(root)
        check(root)
        print('PASS 046 ZIP and 25 manifest entries', flush=True)
        if args.test:
            node = shutil.which('node')
            if not node:
                raise SystemExit('Tests need Node 18+. Omit --test for checksum-only recovery.')
            for suite in ('doors', 'scenes', 'threshold', 'harbor', 'portable'):
                outputs = [str(work / 'Lane.html'), str(work / 'Reading.html')] if suite == 'portable' else []
                subprocess.run([node, 'test/' + suite + '.cjs', *outputs], cwd=root, check=True)
            if (work / 'Reading.html').read_bytes() != (root / 'Reading.html').read_bytes():
                raise SystemExit('Reading copy differs')
            check(root)
            print('PASS five suites and identical Reading.html')
        if args.to:
            if args.to.exists() or args.to.is_symlink():
                raise SystemExit('Destination exists. Choose a new folder.')
            shutil.copytree(root, args.to)
            check(args.to)
            print('Restored. Open', args.to / 'Reading.html')


if __name__ == '__main__':
    try:
        main()
    except (OSError, subprocess.CalledProcessError) as error:
        sys.exit(str(error))
