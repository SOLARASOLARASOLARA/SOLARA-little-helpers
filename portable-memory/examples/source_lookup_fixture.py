"""MIT-licensed classroom check: distinguish absent, ambiguous and unresolved.
Run only on the synthetic temporary directory created here.
"""
from hashlib import sha256
from pathlib import Path
from tempfile import TemporaryDirectory

def inspect(path, expected_heading, expected_digest, cue):
    try:
        raw = path.read_bytes()
    except OSError:
        return "unresolved"
    if sha256(raw).hexdigest() != expected_digest:
        return "unresolved"
    lines = [line for line in raw.decode("utf-8").splitlines() if line.strip()]
    if not lines or lines[0] != expected_heading:
        return "unresolved"
    hits = [i for i, line in enumerate(lines) if line == cue]
    if not hits:
        return "absent in verified source"
    if len(hits) != 1:
        return "ambiguous"
    return lines[hits[0] + 1] if hits[0] + 1 < len(lines) else "no next line"

def main():
    edition = b"# Museum labels\nKey\nBlue\nEcho\nOne\nEcho\nTwo\n"
    same_title_different = b"# Museum labels\nKey\nRed\n"
    digest = sha256(edition).hexdigest()
    with TemporaryDirectory() as tmp:
        folder = Path(tmp)
        old = folder / "old.md"
        new = folder / "new.md"
        old.write_bytes(edition)
        check = lambda p, q: inspect(p, "# Museum labels", digest, q)
        results = [
            (check(old, "Key"), "Blue"),
            (check(old, "Missing"), "absent in verified source"),
            (check(old, "Echo"), "ambiguous"),
        ]
        old.rename(new)  # One changed route: the approved bytes move.
        results.append((check(old, "Key"), "unresolved"))
        results.append((check(new, "Key"), "Blue"))
        old.write_bytes(same_title_different)
        results.append((check(old, "Key"), "unresolved"))
    for idx, (observed, expected) in enumerate(results, 1):
        assert observed == expected, (idx, observed, expected)
        print(f"{idx}: {observed}")
    print(f"{len(results)}/{len(results)} classifications passed")

if __name__ == "__main__":
    main()
